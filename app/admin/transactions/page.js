
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  Search,
  ShieldCheck,
  LogOut,
  Wallet,
  UserRound,
} from "lucide-react";

import { getCurrentUser, logoutUser, getUsers } from "@/utils/auth";

export default function AdminTransactionsPage() {
  const router = useRouter();

  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(Number(amount) || 0);

  function loadTransactions() {
    try {
      const users = getUsers();

      const wallets = JSON.parse(
        localStorage.getItem("wealthpoint_wallets") || "{}"
      );

      const allTransactions = [];

      users.forEach((user) => {
        const wallet = wallets[user.id];

        if (wallet && Array.isArray(wallet.transactions)) {
          wallet.transactions.forEach((transaction) => {
            allTransactions.push({
              ...transaction,
              userName: user.name,
              userEmail: user.email,
            });
          });
        }
      });

      allTransactions.sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      setTransactions(allTransactions);
    } catch (error) {
      console.error("Could not load transactions:", error);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser || currentUser.role !== "admin") {
      router.replace("/login");
      return;
    }

    loadTransactions();
  }, [router]);

  function handleLogout() {
    logoutUser();
    router.replace("/login");
  }

  const filteredTransactions = transactions.filter((transaction) => {
    const searchText = search.toLowerCase();

    return (
      transaction.userName?.toLowerCase().includes(searchText) ||
      transaction.userEmail?.toLowerCase().includes(searchText) ||
      transaction.type?.toLowerCase().includes(searchText) ||
      transaction.status?.toLowerCase().includes(searchText) ||
      transaction.adminEmail?.toLowerCase().includes(searchText) ||
      transaction.id?.toLowerCase().includes(searchText)
    );
  });

  const totalDeposits = transactions
    .filter((item) => item.type === "deposit")
    .reduce((total, item) => total + Number(item.amount), 0);

  const totalWithdrawals = transactions
    .filter((item) => item.type === "withdrawal")
    .reduce((total, item) => total + Number(item.amount), 0);

  const totalAdminCredits = transactions
    .filter((item) => item.type === "admin_credit")
    .reduce((total, item) => total + Number(item.amount), 0);

  const totalAdminDebits = transactions
    .filter((item) => item.type === "admin_debit")
    .reduce((total, item) => total + Number(item.amount), 0);

  function getTransactionLabel(type) {
    const labels = {
      deposit: "Deposit",
      withdrawal: "Withdrawal",
      admin_credit: "Admin Credit",
      admin_debit: "Admin Debit",
    };

    return labels[type] || type || "Unknown";
  }

  function getTransactionStyle(type) {
    if (type === "deposit" || type === "admin_credit") {
      return "bg-green-50 text-green-700";
    }

    return "bg-orange-50 text-orange-700";
  }

  function getTransactionIcon(type) {
    if (type === "deposit" || type === "admin_credit") {
      return <ArrowDownLeft size={14} />;
    }

    return <ArrowUpRight size={14} />;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading transaction logs...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <ShieldCheck size={22} />
            </div>

            <span className="text-xl font-bold text-slate-900">
              Wealth<span className="text-blue-600">Point</span>
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600"
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">

        <Link
          href="/admin/dashboard"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
        >
          <ArrowLeft size={17} />
          Back to Admin Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Transaction Logs
          </h1>

          <p className="mt-2 text-slate-500">
            Monitor user deposits, withdrawals, and administrator wallet adjustments.
          </p>
        </div>

        {/* Transaction Statistics */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <RefreshCw size={22} />
            </div>

            <p className="text-sm text-slate-500">
              Total Transactions
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {transactions.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <ArrowDownLeft size={22} />
            </div>

            <p className="text-sm text-slate-500">
              User Deposits
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {formatMoney(totalDeposits)}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <ArrowUpRight size={22} />
            </div>

            <p className="text-sm text-slate-500">
              User Withdrawals
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {formatMoney(totalWithdrawals)}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Wallet size={22} />
            </div>

            <p className="text-sm text-slate-500">
              Admin Credits
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {formatMoney(totalAdminCredits)}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <ArrowUpRight size={22} />
            </div>

            <p className="text-sm text-slate-500">
              Admin Debits
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {formatMoney(totalAdminDebits)}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <UserRound size={22} />
            </div>

            <p className="text-sm text-slate-500">
              Admin Adjustments
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {
                transactions.filter(
                  (item) =>
                    item.type === "admin_credit" ||
                    item.type === "admin_debit"
                ).length
              }
            </h2>
          </div>

        </div>

        {/* Transactions Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

          <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                All Transactions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {filteredTransactions.length} transaction(s) found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search transactions..."
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
                />
              </div>

              <button
                onClick={loadTransactions}
                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <RefreshCw size={16} />
                Refresh
              </button>

            </div>
          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1100px] text-left">

              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Transaction ID</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Administrator</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-slate-50">

                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {transaction.userName}
                      </p>

                      <p className="text-xs text-slate-500">
                        {transaction.userEmail}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-xs text-slate-500">
                      {transaction.id}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${getTransactionStyle(transaction.type)}`}
                      >
                        {getTransactionIcon(transaction.type)}
                        {getTransactionLabel(transaction.type)}
                      </span>

                      {transaction.note && (
                        <p className="mt-1 text-xs text-slate-400">
                          {transaction.note}
                        </p>
                      )}
                    </td>

                    <td className="px-6 py-4 font-semibold text-slate-800">
                      {formatMoney(transaction.amount)}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {transaction.adminEmail || "—"}
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        {transaction.status || "Unknown"}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      {transaction.date
                        ? new Date(transaction.date).toLocaleString("en-NG")
                        : "—"}
                    </td>

                  </tr>
                ))}

                {filteredTransactions.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-12 text-center text-sm text-slate-500"
                    >
                      No transactions found.
                    </td>
                  </tr>
                )}

              </tbody>
            </table>

          </div>
        </div>

        <div className="mt-6 rounded-xl border border-yellow-200 bg-yellow-50 p-5">
          <h3 className="font-semibold text-yellow-800">
            Demo Transaction Records
          </h3>

          <p className="mt-2 text-sm leading-6 text-yellow-700">
            These records are stored in browser localStorage for demonstration.
            They do not represent verified bank deposits, withdrawals, or actual
            transfers of money.
          </p>
        </div>

      </div>
    </main>
  );
}
