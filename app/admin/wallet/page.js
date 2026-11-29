
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  Wallet,
  Users,
  TrendingUp,
  ArrowDownCircle,
  ArrowUpCircle,
  Search,
  RefreshCw,
  LogOut,
  ShieldCheck,
} from "lucide-react";

import { getCurrentUser, getUsers, logoutUser } from "@/utils/auth";
import {
  getAllWallets,
  adminAdjustWallet,
} from "@/utils/wallet";

export default function AdminWalletPage() {
  const router = useRouter();

  const [admin, setAdmin] = useState(null);
  const [users, setUsers] = useState([]);
  const [wallets, setWallets] = useState({});
  const [search, setSearch] = useState("");
  const [amounts, setAmounts] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Load users and wallet information
  function loadWalletData() {
    setUsers(getUsers());
    setWallets(getAllWallets());
  }

  // Check administrator access
  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    if (currentUser.role !== "admin") {
      router.replace("/dashboard");
      return;
    }

    setAdmin(currentUser);
    loadWalletData();
    setLoading(false);
  }, [router]);

  // Format Nigerian currency
  function formatCurrency(amount) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);
  }

  // Handle amount input
  function handleAmountChange(userId, value) {
    setAmounts((previous) => ({
      ...previous,
      [userId]: value,
    }));
  }

  // Credit or debit a user's wallet
  function handleAdjustment(userId, action) {
    setMessage("");

    const amount = amounts[userId];

    if (!amount || Number(amount) <= 0) {
      setMessage("Please enter a valid amount.");
      return;
    }

    const result = adminAdjustWallet(
      admin,
      userId,
      action,
      amount
    );

    setMessage(result.message);

    if (result.success) {
      loadWalletData();

      setAmounts((previous) => ({
        ...previous,
        [userId]: "",
      }));
    }
  }

  // Refresh wallet information
  function handleRefresh() {
    loadWalletData();
    setMessage("Wallet information refreshed.");
  }

  // Log out administrator
  function handleLogout() {
    logoutUser();
    router.replace("/login");
  }

  // Search users
  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    return (
      user.name?.toLowerCase().includes(searchText) ||
      user.email?.toLowerCase().includes(searchText)
    );
  });

  // Calculate wallet statistics
  const totalBalance = users.reduce((total, user) => {
    return total + Number(wallets[user.id]?.balance || 0);
  }, 0);

  const usersWithBalance = users.filter(
    (user) => Number(wallets[user.id]?.balance || 0) > 0
  ).length;

  const totalWalletTransactions = users.reduce(
    (total, user) => {
      return (
        total +
        (wallets[user.id]?.transactions?.length || 0)
      );
    },
    0
  );

  if (loading || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Loading wallet management...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900 px-6 py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">

          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-3">
                <Wallet size={24} />
              </div>

              <div>
                <h1 className="text-xl font-bold">
                  Wallet Management
                </h1>

                <p className="text-sm text-slate-400">
                  Manage registered users' wallets
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            <button
              onClick={() => router.push("/admin/dashboard")}
              className="flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm transition hover:bg-slate-800"
            >
              <ArrowLeft size={17} />
              Dashboard
            </button>

            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm transition hover:bg-blue-700"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm transition hover:bg-red-700"
            >
              <LogOut size={17} />
              Logout
            </button>

          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">

        {/* Welcome Section */}
        <section>
          <p className="text-sm text-blue-400">
            <ShieldCheck size={15} className="mr-1 inline" />
            Administrator Panel
          </p>

          <h2 className="mt-2 text-2xl font-bold">
            Manage User Wallets
          </h2>

          <p className="mt-2 text-slate-400">
            View wallet balances and perform manual wallet adjustments.
          </p>
        </section>

        {/* Message */}
        {message && (
          <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-300">
            {message}
          </div>
        )}

        {/* Statistics */}
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Total Wallet Balance
              </p>
              <Wallet className="text-blue-400" size={23} />
            </div>

            <h3 className="mt-4 text-2xl font-bold">
              {formatCurrency(totalBalance)}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Registered Users
              </p>
              <Users className="text-purple-400" size={23} />
            </div>

            <h3 className="mt-4 text-2xl font-bold">
              {users.length}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Funded Wallets
              </p>
              <TrendingUp className="text-green-400" size={23} />
            </div>

            <h3 className="mt-4 text-2xl font-bold">
              {usersWithBalance}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Wallet Transactions
              </p>
              <ArrowUpCircle className="text-orange-400" size={23} />
            </div>

            <h3 className="mt-4 text-2xl font-bold">
              {totalWalletTransactions}
            </h3>
          </div>

        </section>

        {/* Search */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5">

          <div className="mb-5">
            <h3 className="text-lg font-bold">
              All User Wallets
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              Search for a user and adjust their wallet balance.
            </p>
          </div>

          <div className="relative mb-6">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-12 pr-4 text-white outline-none transition focus:border-blue-500"
            />
          </div>

          {/* User Wallet List */}
          <div className="space-y-5">

            {filteredUsers.length === 0 ? (
              <div className="py-10 text-center text-slate-400">
                No registered users found.
              </div>
            ) : (
              filteredUsers.map((user) => {
                const balance = Number(
                  wallets[user.id]?.balance || 0
                );

                return (
                  <div
                    key={user.id}
                    className="rounded-xl border border-slate-800 bg-slate-950 p-5"
                  >

                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">

                      {/* User Information */}
                      <div>
                        <h4 className="text-lg font-semibold">
                          {user.name || "Unnamed User"}
                        </h4>

                        <p className="mt-1 text-sm text-slate-400">
                          {user.email}
                        </p>

                        <p className="mt-2 text-xs text-slate-500">
                          User ID: {user.id}
                        </p>
                      </div>

                      {/* Wallet Balance */}
                      <div className="md:text-right">
                        <p className="text-sm text-slate-400">
                          Available Wallet Balance
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-green-400">
                          {formatCurrency(balance)}
                        </h3>
                      </div>

                    </div>

                    {/* Wallet Adjustment */}
                    <div className="mt-5 border-t border-slate-800 pt-5">

                      <p className="mb-3 text-sm font-semibold text-slate-300">
                        Adjust Wallet Balance
                      </p>

                      <div className="flex flex-col gap-3 sm:flex-row">

                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="Enter amount (₦)"
                          value={amounts[user.id] || ""}
                          onChange={(e) =>
                            handleAmountChange(
                              user.id,
                              e.target.value
                            )
                          }
                          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
                        />

                        <button
                          onClick={() =>
                            handleAdjustment(user.id, "credit")
                          }
                          className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 font-semibold transition hover:bg-green-700"
                        >
                          <ArrowDownCircle size={18} />
                          Credit Wallet
                        </button>

                        <button
                          onClick={() =>
                            handleAdjustment(user.id, "debit")
                          }
                          className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold transition hover:bg-red-700"
                        >
                          <ArrowUpCircle size={18} />
                          Debit Wallet
                        </button>

                      </div>

                      <p className="mt-3 text-xs text-slate-500">
                        Every successful adjustment is recorded in the user's wallet transaction history.
                      </p>

                    </div>

                  </div>
                );
              })
            )}

          </div>
        </section>

        {/* Notice */}
        <section className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">
          <h3 className="font-semibold text-yellow-400">
            Important Notice
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            This is a demonstration wallet management system using
            browser localStorage. Wallet adjustments are not real
            financial transactions and do not move actual money.
          </p>
        </section>

      </main>
    </div>
  );
}
