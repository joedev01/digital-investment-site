
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  UserRound,
  Mail,
  CalendarDays,
  Wallet,
  TrendingUp,
  ArrowDownCircle,
  ArrowUpCircle,
  BriefcaseBusiness,
  LogOut,
  ShieldCheck,
  Ban,
  CheckCircle,
  RefreshCw,
} from "lucide-react";

import {
  getCurrentUser,
  getUsers,
  logoutUser,
  updateUserStatus,
} from "@/utils/auth";

import { getWalletData } from "@/utils/wallet";
import { getAllInvestments } from "@/utils/investments";

export default function AdminUserDetailsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState({
    balance: 0,
    transactions: [],
  });
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Load selected user's information.
  const loadUserData = () => {
    const params = new URLSearchParams(window.location.search);
    const userId = params.get("id");

    if (!userId) {
      setUser(null);
      return;
    }

    const selectedUser = getUsers().find(
      (item) => String(item.id) === userId
    );

    if (!selectedUser) {
      setUser(null);
      return;
    }

    setUser(selectedUser);

    const walletData = getWalletData(selectedUser.id);

    setWallet({
      balance: Number(walletData.balance) || 0,
      transactions: walletData.transactions || [],
    });

    const userInvestments = getAllInvestments().filter(
      (item) => item.userId === selectedUser.id
    );

    setInvestments(userInvestments);
  };

  useEffect(() => {
    const currentAdmin = getCurrentUser();

    if (!currentAdmin) {
      router.replace("/login");
      return;
    }

    if (currentAdmin.role !== "admin") {
      router.replace("/dashboard");
      return;
    }

    loadUserData();
    setLoading(false);
  }, [router]);

  // Suspend or activate the selected account.
  const handleStatusChange = (newStatus) => {
    if (!user) return;

    const result = updateUserStatus(user.id, newStatus);

    setMessage(result.message);

    if (result.success) {
      loadUserData();
    }
  };

  // Refresh user information.
  const handleRefresh = () => {
    loadUserData();
    setMessage("User information refreshed.");
  };

  // Log out administrator.
  const handleLogout = () => {
    logoutUser();
    router.push("/login");
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const totalInvested = investments.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  const totalExpectedReturns = investments.reduce(
    (total, item) => total + Number(item.expectedReturn || 0),
    0
  );

  const totalDeposits = wallet.transactions
    .filter((item) => item.type === "deposit")
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const totalWithdrawals = wallet.transactions
    .filter((item) => item.type === "withdrawal")
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading user details...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-5">
        <UserRound size={45} className="text-gray-300" />

        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          User not found
        </h1>

        <p className="mt-2 text-gray-500">
          No registered user was found with that account ID.
        </p>

        <button
          onClick={() => router.push("/admin/users")}
          className="mt-6 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
        >
          Return to User Management
        </button>
      </div>
    );
  }

  const isSuspended = user.status === "Suspended";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <h1 className="text-2xl font-bold text-slate-900">
            Wealth<span className="text-emerald-500">Point</span>
            <span className="ml-2 text-sm font-normal text-gray-500">
              Admin
            </span>
          </h1>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-red-600"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => router.push("/admin/users")}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-emerald-600"
          >
            <ArrowLeft size={18} />
            Back to User Management
          </button>

          <button
            onClick={handleRefresh}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 hover:border-emerald-500 hover:text-emerald-600"
          >
            <RefreshCw size={17} />
            Refresh Details
          </button>
        </div>

        {/* STATUS MESSAGE */}
        {message && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">
            {message}
          </div>
        )}

        {/* USER PROFILE */}
        <section className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
              <UserRound size={32} />
            </div>

            <div>
              <p className="text-sm font-semibold text-emerald-600">
                Registered User
              </p>

              <h2 className="mt-1 text-2xl font-bold text-slate-900">
                {user.name}
              </h2>

              <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                <Mail size={15} />
                {user.email}
              </p>
            </div>

            <span
              className={`ml-auto inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
                isSuspended
                  ? "bg-red-100 text-red-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {isSuspended ? <Ban size={16} /> : <ShieldCheck size={16} />}
              {isSuspended ? "Suspended Account" : "Active Account"}
            </span>
          </div>

          <div className="mt-7 grid gap-5 border-t border-gray-100 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-sm text-gray-500">User ID</p>
              <p className="mt-1 break-all font-medium text-slate-800">
                {user.id}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Registration Date</p>
              <p className="mt-1 flex items-center gap-2 font-medium text-slate-800">
                <CalendarDays size={16} />
                {formatDate(user.createdAt)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Account Status</p>
              <p
                className={`mt-1 font-semibold ${
                  isSuspended ? "text-red-600" : "text-emerald-600"
                }`}
              >
                {user.status || "Active"}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Last Status Update</p>
              <p className="mt-1 font-medium text-slate-800">
                {formatDate(user.updatedAt)}
              </p>
            </div>
          </div>

          {/* ACCOUNT MANAGEMENT */}
          <div className="mt-7 border-t border-gray-100 pt-6">
            <h3 className="font-bold text-slate-900">
              Account Management
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Manage this user's access to WealthPoint.
            </p>

            <div className="mt-5">
              {isSuspended ? (
                <button
                  type="button"
                  onClick={() => handleStatusChange("Active")}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
                >
                  <CheckCircle size={19} />
                  Activate Account
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleStatusChange("Suspended")}
                  className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  <Ban size={19} />
                  Suspend Account
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ACCOUNT SUMMARY */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <Wallet size={25} className="text-emerald-600" />
            <p className="mt-4 text-sm text-gray-500">Wallet Balance</p>
            <h3 className="mt-2 text-xl font-bold text-slate-900">
              {formatCurrency(wallet.balance)}
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <BriefcaseBusiness size={25} className="text-blue-600" />
            <p className="mt-4 text-sm text-gray-500">Total Invested</p>
            <h3 className="mt-2 text-xl font-bold text-slate-900">
              {formatCurrency(totalInvested)}
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <TrendingUp size={25} className="text-purple-600" />
            <p className="mt-4 text-sm text-gray-500">Projected Returns</p>
            <h3 className="mt-2 text-xl font-bold text-slate-900">
              {formatCurrency(totalExpectedReturns)}
            </h3>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <Wallet size={25} className="text-orange-600" />
            <p className="mt-4 text-sm text-gray-500">Number of Investments</p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">
              {investments.length}
            </h3>
          </div>
        </div>

        {/* WALLET ACTIVITY */}
        <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            Wallet Activity
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-emerald-50 p-5">
              <ArrowDownCircle className="text-emerald-600" size={25} />
              <p className="mt-3 text-sm text-gray-600">Total Deposits</p>
              <p className="mt-1 text-xl font-bold text-emerald-700">
                {formatCurrency(totalDeposits)}
              </p>
            </div>

            <div className="rounded-xl bg-red-50 p-5">
              <ArrowUpCircle className="text-red-600" size={25} />
              <p className="mt-3 text-sm text-gray-600">Total Withdrawals</p>
              <p className="mt-1 text-xl font-bold text-red-700">
                {formatCurrency(totalWithdrawals)}
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="px-4 py-4">Transaction</th>
                  <th className="px-4 py-4">Amount</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Date</th>
                </tr>
              </thead>

              <tbody>
                {wallet.transactions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                      No wallet transactions yet.
                    </td>
                  </tr>
                ) : (
                  wallet.transactions.map((transaction) => (
                    <tr key={transaction.id} className="border-b border-gray-100">
                      <td className="px-4 py-4 font-medium capitalize text-slate-800">
                        {transaction.type}
                      </td>
                      <td className="px-4 py-4 font-semibold text-slate-900">
                        {formatCurrency(transaction.amount)}
                      </td>
                      <td className="px-4 py-4 text-emerald-700">
                        {transaction.status}
                      </td>
                      <td className="px-4 py-4 text-gray-500">
                        {formatDate(transaction.date)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* INVESTMENT HISTORY */}
        <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">
            Investment History
          </h2>

          {investments.length === 0 ? (
            <p className="py-10 text-center text-gray-500">
              This user has not created any investment records yet.
            </p>
          ) : (
            <div className="mt-5 space-y-4">
              {investments.map((investment) => (
                <div
                  key={investment.id}
                  className="rounded-xl border border-gray-200 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-bold text-slate-900">
                      {investment.planName}
                    </h3>

                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {investment.status}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="text-xs text-gray-500">Amount Invested</p>
                      <p className="mt-1 font-bold text-slate-900">
                        {formatCurrency(investment.amount)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Projected Return</p>
                      <p className="mt-1 font-bold text-emerald-600">
                        {formatCurrency(investment.expectedReturn)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Duration</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {investment.duration} days
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Start Date</p>
                      <p className="mt-1 font-semibold text-slate-900">
                        {formatDate(investment.startDate)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <p className="mt-6 text-xs leading-6 text-gray-500">
          Demo notice: This page displays locally stored test account
          information and simulated wallet and investment records. It does
          not process or verify real financial activity.
        </p>
      </main>
    </div>
  );
}
