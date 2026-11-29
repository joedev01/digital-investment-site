
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Users,
  TrendingUp,
  Wallet,
  RefreshCw,
  LogOut,
} from "lucide-react";

import { getCurrentUser, logoutUser } from "@/utils/auth";
import {
  getAllInvestments,
  updateInvestmentStatus,
} from "@/utils/investments";

export default function AdminInvestmentsPage() {
  const router = useRouter();

  const [admin, setAdmin] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [updateMessage, setUpdateMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadInvestments = () => {
    setInvestments(getAllInvestments());
  };

  function handleStatusChange(investmentId, newStatus) {
    const result = updateInvestmentStatus(investmentId, newStatus);

    setUpdateMessage(result.message);

    if (result.success) {
      loadInvestments();
    }
  }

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
    loadInvestments();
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

  const uniqueInvestors = new Set(
    investments.map((item) => item.userId)
  ).size;

  const filteredInvestments = investments.filter((item) => {
    const searchText = search.toLowerCase();

    return (
      (item.userName || "").toLowerCase().includes(searchText) ||
      (item.userEmail || "").toLowerCase().includes(searchText) ||
      (item.planName || "").toLowerCase().includes(searchText) ||
      (item.id || "").toLowerCase().includes(searchText)
    );
  });

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading admin investments...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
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

          <div className="flex items-center gap-3 rounded-lg bg-slate-800 px-4 py-3 font-semibold text-white">
            <BriefcaseBusiness size={20} />
            Investments
          </div>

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

      <main className="p-5 md:ml-64 md:p-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-emerald-600">
              WealthPoint Administration
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Investment Management
            </h1>

            <p className="mt-2 text-gray-500">
              Welcome, {admin?.name || "Administrator"}.
              View investment records from all users.
            </p>
          </div>

          <button
            onClick={loadInvestments}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
          >
            <RefreshCw size={18} />
            Refresh Records
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <BriefcaseBusiness className="text-emerald-600" size={25} />
            <p className="mt-4 text-sm text-gray-500">Total Investments</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {investments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <Wallet className="text-blue-600" size={25} />
            <p className="mt-4 text-sm text-gray-500">Total Amount Invested</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              {formatCurrency(totalInvested)}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <TrendingUp className="text-purple-600" size={25} />
            <p className="mt-4 text-sm text-gray-500">Projected Returns</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900">
              {formatCurrency(totalExpectedReturns)}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <Users className="text-orange-600" size={25} />
            <p className="mt-4 text-sm text-gray-500">Investors</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              {uniqueInvestors}
            </h2>
          </div>
        </div>

        <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                All Investment Records
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Investment records created by registered users
              </p>
            </div>

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search investor or plan..."
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 sm:w-72"
            />
          </div>

          {updateMessage && (
            <div className="mb-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              {updateMessage}
            </div>
          )}

          {filteredInvestments.length === 0 ? (
            <div className="py-16 text-center">
              <BriefcaseBusiness
                size={45}
                className="mx-auto text-gray-300"
              />

              <h3 className="mt-4 font-bold text-slate-800">
                No investment records found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Investment records will appear here when users create them.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="px-4 py-4">Investor</th>
                    <th className="px-4 py-4">Investment Plan</th>
                    <th className="px-4 py-4">Amount</th>
                    <th className="px-4 py-4">Projected Return</th>
                    <th className="px-4 py-4">Duration</th>
                    <th className="px-4 py-4">Date</th>
                    <th className="px-4 py-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredInvestments.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <td className="px-4 py-5">
                        <p className="font-semibold text-slate-900">
                          {item.userName || "Unknown User"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {item.userEmail || "No email"}
                        </p>
                      </td>

                      <td className="px-4 py-5 font-medium text-slate-800">
                        {item.planName || "Unknown Plan"}
                      </td>

                      <td className="px-4 py-5 font-semibold text-slate-900">
                        {formatCurrency(item.amount)}
                      </td>

                      <td className="px-4 py-5 font-semibold text-emerald-600">
                        {formatCurrency(item.expectedReturn)}
                      </td>

                      <td className="px-4 py-5 text-gray-600">
                        {item.duration} days
                      </td>

                      <td className="px-4 py-5 text-gray-600">
                        {formatDate(item.startDate)}
                      </td>

                      <td className="px-4 py-5">
                        <div className="space-y-2">
                          <span
                            className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                              item.status === "Completed"
                                ? "bg-blue-50 text-blue-700"
                                : item.status === "Cancelled"
                                ? "bg-red-50 text-red-700"
                                : "bg-emerald-50 text-emerald-700"
                            }`}
                          >
                            {item.status || "Unknown"}
                          </span>

                          <select
                            value={item.status || "Active"}
                            onChange={(event) =>
                              handleStatusChange(
                                item.id,
                                event.target.value
                              )
                            }
                            className="block w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs outline-none focus:border-emerald-500"
                          >
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="mt-6 text-xs leading-6 text-gray-500">
          Demo notice: These figures come from browser localStorage and
          represent sample investment records, not verified real-money
          investments or actual earnings. Status changes are also demo
          administrative updates.
        </p>
      </main>
    </div>
  );
}
