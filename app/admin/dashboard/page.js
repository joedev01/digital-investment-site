
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Menu,
  X,
  Users,
  UserCheck,
  LogOut,
  LayoutDashboard,
  Mail,
  CalendarDays,
  History,
  TrendingUp,
  UsersRound,
  Wallet,
  ArrowDownCircle,
  ArrowUpCircle,
  BriefcaseBusiness,
  CheckCircle,
  XCircle,
  RefreshCw,
  Bell,
} from "lucide-react";

import { getCurrentUser, getUsers, logoutUser } from "@/utils/auth";
import { getAllInvestments } from "@/utils/investments";
import { getUnreadNotificationCount } from "@/utils/notifications";

export default function AdminDashboard() {
  const router = useRouter();

  const [users, setUsers] = useState([]);
  const [admin, setAdmin] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loadDashboardData = () => {
    const registeredUsers = getUsers();
    const allInvestments = getAllInvestments();

    let allTransactions = [];

    try {
      const wallets = JSON.parse(
        localStorage.getItem("wealthpoint_wallets") || "{}"
      );

      Object.entries(wallets).forEach(([userId, wallet]) => {
        const user = registeredUsers.find(
          (item) => item.id === userId
        );

        (wallet.transactions || []).forEach((transaction) => {
          allTransactions.push({
            ...transaction,
            userId,
            userName: user?.name || "Unknown User",
            userEmail: user?.email || "No email",
          });
        });
      });
    } catch (error) {
      console.error("Error loading wallet transactions:", error);
    }

    setUsers(registeredUsers);
    setInvestments(allInvestments);
    setTransactions(allTransactions);
    setUnreadCount(getUnreadNotificationCount());
  };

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
    loadDashboardData();
    setLoading(false);
  }, [router]);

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

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const totalInvested = investments.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  const activeInvestments = investments.filter(
    (item) => item.status === "Active"
  ).length;

  const completedInvestments = investments.filter(
    (item) => item.status === "Completed"
  ).length;

  const cancelledInvestments = investments.filter(
    (item) => item.status === "Cancelled"
  ).length;

  const totalDeposits = transactions
    .filter((item) => item.type === "deposit")
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const totalWithdrawals = transactions
    .filter((item) => item.type === "withdrawal")
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const recentTransactions = [...transactions]
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    .slice(0, 5);

  const totalStatus = investments.length || 1;

  const activePercentage =
    (activeInvestments / totalStatus) * 100;

  const completedPercentage =
    (completedInvestments / totalStatus) * 100;

  const cancelledPercentage =
    (cancelledInvestments / totalStatus) * 100;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* DESKTOP SIDEBAR */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 bg-slate-950 p-6 text-white md:block">

        <h1 className="text-2xl font-bold">
          Wealth<span className="text-emerald-400">Point</span>
        </h1>

        <p className="mt-2 text-sm text-gray-400">
          Admin Panel
        </p>

        <nav className="mt-12 space-y-4">

          <div className="flex items-center gap-3 rounded-lg bg-slate-800 px-4 py-3">
            <LayoutDashboard size={20} />
            Dashboard
          </div>

          <button
            type="button"
            onClick={() => router.push("/dashboard?preview=true")}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-slate-800 hover:text-white"
          >
            <Users size={20} />
            Switch to User Dashboard
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/notifications")}
            className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-gray-300 transition hover:bg-slate-800 hover:text-white"
          >
            <span className="flex items-center gap-3">
              <Bell size={20} />
              Notifications
            </span>

            {unreadCount > 0 && (
              <span className="rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/investments")}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-slate-800 hover:text-white"
          >
            <TrendingUp size={20} />
            Investments
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/users")}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-slate-800 hover:text-white"
          >
            <UsersRound size={20} />
            User Management
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/transactions")}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-slate-800 hover:text-white"
          >
            <History size={20} />
            Transaction Logs
          </button>

        </nav>

        <button
          onClick={handleLogout}
          className="absolute bottom-8 left-6 flex items-center gap-3 text-gray-300 hover:text-white"
        >
          <LogOut size={20} />
          Logout
        </button>

      </aside>

      {/* MOBILE SIDEBAR */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">

          {/* DARK OVERLAY */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/60"
          />

          {/* SLIDE-OUT MENU */}
          <aside className="absolute left-0 top-0 flex h-full w-80 max-w-[85%] flex-col bg-slate-950 p-6 text-white shadow-2xl">

            <div className="flex items-center justify-between">

              <h1 className="text-2xl font-bold">
                Wealth<span className="text-emerald-400">Point</span>
              </h1>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="rounded-lg p-2 text-gray-300 transition hover:bg-slate-800 hover:text-white"
              >
                <X size={24} />
              </button>

            </div>

            <p className="mt-2 text-sm text-gray-400">
              Admin Panel
            </p>

            <nav className="mt-10 flex-1 space-y-3">

              <div className="flex items-center gap-3 rounded-lg bg-slate-800 px-4 py-3">
                <LayoutDashboard size={20} />
                Dashboard
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push("/dashboard?preview=true");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-300 transition hover:bg-slate-800 hover:text-white"
              >
                <Users size={20} />
                Switch to User Dashboard
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push("/admin/notifications");
                }}
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-gray-300 transition hover:bg-slate-800 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <Bell size={20} />
                  Notifications
                </span>

                {unreadCount > 0 && (
                  <span className="rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push("/admin/investments");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-300 transition hover:bg-slate-800 hover:text-white"
              >
                <TrendingUp size={20} />
                Investments
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push("/admin/users");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-300 transition hover:bg-slate-800 hover:text-white"
              >
                <UsersRound size={20} />
                User Management
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  router.push("/admin/transactions");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-gray-300 transition hover:bg-slate-800 hover:text-white"
              >
                <History size={20} />
                Transaction Logs
              </button>

            </nav>

            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 transition hover:bg-slate-800 hover:text-white"
            >
              <LogOut size={20} />
              Logout
            </button>

          </aside>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="p-5 md:ml-64 md:p-10">

        {/* HEADER */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">

          <div>
            <p className="text-sm font-semibold text-emerald-600">
              WealthPoint Administration
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Dashboard Overview
            </h2>

            <p className="mt-2 text-gray-500">
              Welcome back, {admin?.name || "Administrator"}.
              Here's what's happening on WealthPoint.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white text-slate-700 shadow-sm transition hover:bg-gray-100 md:hidden"
            >
              <Menu size={23} />
            </button>

            {/* NOTIFICATION BELL */}
            <button
              type="button"
              onClick={() => router.push("/admin/notifications")}
              aria-label={`Notifications, ${unreadCount} unread`}
              className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 bg-white text-slate-700 shadow-sm transition hover:bg-gray-100"
            >
              <Bell size={22} />

              {unreadCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </span>
              )}
            </button>

            {/* REFRESH BUTTON */}
            <button
              onClick={loadDashboardData}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-gray-100"
            >
              <RefreshCw size={18} />
              Refresh
            </button>

            {/* MOBILE LOGOUT */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-700 md:hidden"
            >
              <LogOut size={18} />
              Logout
            </button>

          </div>
        </div>

        {/* USER AND FINANCIAL SUMMARY */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Registered Users</p>
                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  {users.length}
                </h3>
              </div>
              <div className="rounded-xl bg-emerald-100 p-4 text-emerald-600">
                <Users size={27} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Deposits</p>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {formatCurrency(totalDeposits)}
                </h3>
              </div>
              <div className="rounded-xl bg-blue-100 p-4 text-blue-600">
                <ArrowDownCircle size={27} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Withdrawals</p>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {formatCurrency(totalWithdrawals)}
                </h3>
              </div>
              <div className="rounded-xl bg-orange-100 p-4 text-orange-600">
                <ArrowUpCircle size={27} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Amount Invested</p>
                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {formatCurrency(totalInvested)}
                </h3>
              </div>
              <div className="rounded-xl bg-purple-100 p-4 text-purple-600">
                <Wallet size={27} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Investments</p>
                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  {investments.length}
                </h3>
              </div>
              <div className="rounded-xl bg-indigo-100 p-4 text-indigo-600">
                <BriefcaseBusiness size={27} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Accounts</p>
                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  {users.filter((user) => user.status !== "Suspended").length}
                </h3>
              </div>
              <div className="rounded-xl bg-teal-100 p-4 text-teal-600">
                <UserCheck size={27} />
              </div>
            </div>
          </div>

        </div>

        {/* INVESTMENT STATUS ANALYTICS */}
        <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

          <div className="mb-7">
            <h3 className="text-xl font-bold text-slate-900">
              Investment Status Overview
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Monitor the status of all investment records.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">

            <div className="rounded-xl bg-emerald-50 p-5">
              <div className="flex items-center gap-3 text-emerald-700">
                <TrendingUp size={22} />
                <span className="font-semibold">Active</span>
              </div>
              <h3 className="mt-4 text-3xl font-bold text-emerald-800">
                {activeInvestments}
              </h3>
              <p className="mt-1 text-sm text-emerald-700">
                Active investments
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-5">
              <div className="flex items-center gap-3 text-blue-700">
                <CheckCircle size={22} />
                <span className="font-semibold">Completed</span>
              </div>
              <h3 className="mt-4 text-3xl font-bold text-blue-800">
                {completedInvestments}
              </h3>
              <p className="mt-1 text-sm text-blue-700">
                Completed investments
              </p>
            </div>

            <div className="rounded-xl bg-red-50 p-5">
              <div className="flex items-center gap-3 text-red-700">
                <XCircle size={22} />
                <span className="font-semibold">Cancelled</span>
              </div>
              <h3 className="mt-4 text-3xl font-bold text-red-800">
                {cancelledInvestments}
              </h3>
              <p className="mt-1 text-sm text-red-700">
                Cancelled investments
              </p>
            </div>

          </div>

          <div className="mt-8">
            <p className="mb-3 text-sm font-semibold text-slate-700">
              Investment Distribution
            </p>

            <div className="flex h-4 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className="bg-emerald-500 transition-all"
                style={{ width: `${activePercentage}%` }}
              />
              <div
                className="bg-blue-500 transition-all"
                style={{ width: `${completedPercentage}%` }}
              />
              <div
                className="bg-red-500 transition-all"
                style={{ width: `${cancelledPercentage}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-5 text-xs text-gray-500">
              <span>● Active</span>
              <span>● Completed</span>
              <span>● Cancelled</span>
            </div>
          </div>

        </section>

        {/* RECENT TRANSACTIONS */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Recent Transactions
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                The latest five wallet transactions.
              </p>
            </div>

            <button
              onClick={() => router.push("/admin/transactions")}
              className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
            >
              View All Transactions →
            </button>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="p-10 text-center text-sm text-gray-500">
              No wallet transactions have been recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">

                <thead className="bg-gray-50 text-sm text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">User</th>
                    <th className="px-6 py-4 font-medium">Type</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {recentTransactions.map((transaction) => (
                    <tr key={transaction.id}>

                      <td className="px-6 py-5">
                        <p className="font-semibold text-slate-800">
                          {transaction.userName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {transaction.userEmail}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            transaction.type === "deposit"
                              ? "bg-emerald-100 text-emerald-700"
                              : transaction.type === "withdrawal"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {transaction.type.replace("_", " ")}
                        </span>
                      </td>

                      <td className="px-6 py-5 font-semibold text-slate-900">
                        {formatCurrency(transaction.amount)}
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500">
                        {formatDate(transaction.date)}
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </section>

        {/* REGISTERED USERS */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="border-b border-gray-100 p-6">
            <h3 className="text-xl font-bold text-slate-900">
              Registered Users
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              View the people who have created WealthPoint accounts.
            </p>
          </div>

          {users.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="mx-auto mb-4 text-gray-300" size={45} />
              <h4 className="font-semibold text-slate-800">
                No registered users yet
              </h4>
              <p className="mt-2 text-sm text-gray-500">
                New users will appear here after registration.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">

                <thead className="bg-gray-50 text-sm text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">User</th>
                    <th className="px-6 py-4 font-medium">Email</th>
                    <th className="px-6 py-4 font-medium">Date Registered</th>
                    <th className="px-6 py-4 font-medium">Details</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50">

                      <td className="whitespace-nowrap px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
                            {user.name?.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-medium text-slate-800">
                            {user.name}
                          </span>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-gray-600">
                        <span className="flex items-center gap-2">
                          <Mail size={15} />
                          {user.email}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-gray-600">
                        <span className="flex items-center gap-2">
                          <CalendarDays size={15} />
                          {formatDate(user.createdAt)}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5">
                        <button
                          type="button"
                          onClick={() =>
                            router.push(
                              `/admin/users/details?id=${encodeURIComponent(user.id)}`
                            )
                          }
                          className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-600"
                        >
                          View Details
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </section>

        {/* FOOTER */}
        <p className="mt-8 text-center text-xs leading-6 text-gray-400">
          © 2026 WealthPoint. Admin Dashboard.
          Analytics are based on browser localStorage demo records.
          They are not verified real-money financial records.
        </p>

      </main>
    </div>
  );
}
