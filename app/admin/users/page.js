
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  UserRound,
  Mail,
  CalendarDays,
  Search,
  ArrowLeft,
  LogOut,
  RefreshCw,
  TrendingUp,
  Wallet,
  ShieldCheck,
  Ban,
  CheckCircle,
} from "lucide-react";

import {
  getCurrentUser,
  getUsers,
  logoutUser,
  updateUserStatus,
} from "@/utils/auth";

import { getAllInvestments } from "@/utils/investments";

export default function AdminUsersPage() {
  const router = useRouter();

  const [admin, setAdmin] = useState(null);
  const [users, setUsers] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Load registered users and investments.
  const loadData = () => {
    const registeredUsers = getUsers();
    const allInvestments = getAllInvestments();

    setUsers(registeredUsers);
    setInvestments(allInvestments);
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
    loadData();
    setLoading(false);
  }, [router]);

  // Suspend or activate a user account.
  const handleStatusChange = (userId, newStatus) => {
    const result = updateUserStatus(userId, newStatus);

    setMessage(result.message);

    if (result.success) {
      loadData();
    }
  };

  // Log out administrator.
  const handleLogout = () => {
    logoutUser();
    router.push("/login");
  };

  // Format currency.
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);

  // Format registration date.
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Calculate total amount invested.
  const totalInvested = investments.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );

  // Search users by name or email.
  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    return (
      (user.name || "").toLowerCase().includes(searchText) ||
      (user.email || "").toLowerCase().includes(searchText)
    );
  });

  // Count each user's investments.
  const getUserInvestmentCount = (userId) =>
    investments.filter((item) => item.userId === userId).length;

  // Calculate each user's total investment.
  const getUserInvestmentTotal = (userId) =>
    investments
      .filter((item) => item.userId === userId)
      .reduce((total, item) => total + Number(item.amount || 0), 0);

  // Account status totals.
  const activeUsers = users.filter(
    (user) => (user.status || "Active") === "Active"
  ).length;

  const suspendedUsers = users.filter(
    (user) => user.status === "Suspended"
  ).length;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading registered users...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 hidden h-screen w-64 bg-slate-950 p-6 text-white md:block">
        <h1 className="text-2xl font-bold">
          Wealth<span className="text-emerald-400">Point</span>
        </h1>

        <p className="mt-2 text-sm text-gray-400">Admin Panel</p>

        <nav className="mt-12 space-y-4">
          <button
            onClick={() => router.push("/admin/dashboard")}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-slate-800"
          >
            <ArrowLeft size={20} />
            Admin Dashboard
          </button>

          <div className="flex items-center gap-3 rounded-lg bg-slate-800 px-4 py-3 font-semibold">
            <Users size={20} />
            User Management
          </div>

          <button
            onClick={() => router.push("/admin/investments")}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-slate-800"
          >
            <TrendingUp size={20} />
            Investments
          </button>

          <button
            onClick={() => router.push("/admin/transactions")}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-slate-800"
          >
            <Wallet size={20} />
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

      {/* MAIN CONTENT */}
      <main className="p-5 md:ml-64 md:p-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-emerald-600">
              WealthPoint Administration
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              User Management
            </h1>

            <p className="mt-2 text-gray-500">
              Welcome, {admin?.name || "Administrator"}. Manage registered users.
            </p>
          </div>

          <button
            onClick={() => {
              loadData();
              setMessage("");
            }}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            <RefreshCw size={18} />
            Refresh Users
          </button>
        </div>

        {/* SUMMARY CARDS */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <Users size={25} className="text-emerald-600" />
            <p className="mt-4 text-sm text-gray-500">Registered Users</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {users.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <TrendingUp size={25} className="text-blue-600" />
            <p className="mt-4 text-sm text-gray-500">Total Investments</p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              {investments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <Wallet size={25} className="text-purple-600" />
            <p className="mt-4 text-sm text-gray-500">Total Amount Invested</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              {formatCurrency(totalInvested)}
            </h2>
          </div>
        </div>

        {/* ACCOUNT STATUS SUMMARY */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-emerald-600" size={24} />
              <p className="text-sm text-gray-500">Active Accounts</p>
            </div>

            <h2 className="mt-3 text-3xl font-bold text-emerald-600">
              {activeUsers}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Ban className="text-red-500" size={24} />
              <p className="text-sm text-gray-500">Suspended Accounts</p>
            </div>

            <h2 className="mt-3 text-3xl font-bold text-red-500">
              {suspendedUsers}
            </h2>
          </div>
        </div>

        {/* STATUS MESSAGE */}
        {message && (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-medium text-emerald-700">
            {message}
          </div>
        )}

        {/* REGISTERED USERS TABLE */}
        <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Registered Users
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Manage user accounts and investment activity
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search name or email..."
                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="py-16 text-center">
              <UserRound size={45} className="mx-auto text-gray-300" />

              <h3 className="mt-4 font-bold text-slate-800">
                No users found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Registered users will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="px-4 py-4">User</th>
                    <th className="px-4 py-4">Registration Date</th>
                    <th className="px-4 py-4">Investments</th>
                    <th className="px-4 py-4">Total Invested</th>
                    <th className="px-4 py-4">Account Status</th>
                    <th className="px-4 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredUsers.map((user) => {
                    const isSuspended = user.status === "Suspended";

                    return (
                      <tr
                        key={user.id}
                        className="border-b border-gray-100 last:border-0"
                      >
                        <td className="px-4 py-5">
                          <p className="font-semibold text-slate-900">
                            {user.name || "Unnamed User"}
                          </p>

                          <p className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                            <Mail size={13} />
                            {user.email}
                          </p>
                        </td>

                        <td className="px-4 py-5 text-gray-600">
                          <span className="flex items-center gap-2">
                            <CalendarDays size={15} />
                            {formatDate(user.createdAt)}
                          </span>
                        </td>

                        <td className="px-4 py-5 font-semibold text-slate-800">
                          {getUserInvestmentCount(user.id)}
                        </td>

                        <td className="px-4 py-5 font-semibold text-emerald-600">
                          {formatCurrency(getUserInvestmentTotal(user.id))}
                        </td>

                        {/* ACCOUNT STATUS */}
                        <td className="px-4 py-5">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold ${
                              isSuspended
                                ? "bg-red-100 text-red-700"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {isSuspended ? (
                              <Ban size={14} />
                            ) : (
                              <ShieldCheck size={14} />
                            )}

                            {isSuspended ? "Suspended" : "Active"}
                          </span>
                        </td>

                        {/* ACCOUNT ACTIONS */}
                        <td className="px-4 py-5">
                          <div className="flex flex-col items-start gap-2">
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

                            {isSuspended ? (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(user.id, "Active")
                                }
                                className="flex items-center gap-2 rounded-lg bg-emerald-100 px-4 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-200"
                              >
                                <CheckCircle size={14} />
                                Activate Account
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleStatusChange(user.id, "Suspended")
                                }
                                className="flex items-center gap-2 rounded-lg bg-red-100 px-4 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-200"
                              >
                                <Ban size={14} />
                                Suspend Account
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="mt-6 text-xs leading-6 text-gray-500">
          Demo notice: User and investment information is currently stored
          in browser localStorage. This page is for development and testing,
          not production account administration.
        </p>
      </main>
    </div>
  );
}
