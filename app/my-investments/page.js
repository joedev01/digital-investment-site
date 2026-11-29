
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  TrendingUp,
  Wallet,
  Clock,
  CalendarDays,
  ArrowLeft,
  LogOut,
  BriefcaseBusiness,
} from "lucide-react";

import { getCurrentUser, logoutUser } from "@/utils/auth";
import { getUserInvestments } from "@/utils/investments";

export default function MyInvestmentsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    if (currentUser.role === "admin") {
      router.replace("/admin/dashboard");
      return;
    }

    setUser(currentUser);

    const userInvestments = getUserInvestments(currentUser.id);
    setInvestments(userInvestments);
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    logoutUser();
    router.push("/login");
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const totalInvested = investments.reduce(
    (total, investment) => total + Number(investment.amount || 0),
    0
  );

  const totalExpectedReturns = investments.reduce(
    (total, investment) =>
      total + Number(investment.expectedReturn || 0),
    0
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Loading your investments...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/dashboard" className="text-2xl font-bold text-slate-900">
            Wealth<span className="text-emerald-500">Point</span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10">
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-emerald-600"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <p className="font-semibold text-emerald-600">Investment Overview</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            My Investments
          </h1>
          <p className="mt-2 text-gray-500">
            Welcome {user?.name}. Track your investment records here.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Total Invested</p>
              <Wallet className="text-emerald-600" size={23} />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              {formatCurrency(totalInvested)}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Projected Returns</p>
              <TrendingUp className="text-emerald-600" size={23} />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-emerald-600">
              {formatCurrency(totalExpectedReturns)}
            </h2>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Number of Investments</p>
              <BriefcaseBusiness className="text-blue-600" size={23} />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              {investments.length}
            </h2>
          </div>
        </div>

        <section className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Investment History
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Your recorded investment plans
              </p>
            </div>

            <Link
              href="/plans"
              className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              Explore Plans
            </Link>
          </div>

          {investments.length === 0 ? (
            <div className="py-16 text-center">
              <BriefcaseBusiness
                size={45}
                className="mx-auto text-gray-300"
              />
              <h3 className="mt-4 text-lg font-bold text-slate-800">
                No investments yet
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                You haven't created any investment records yet.
              </p>
              <Link
                href="/plans"
                className="mt-6 inline-block rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
              >
                View Investment Plans
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {investments.map((investment) => (
                <div
                  key={investment.id}
                  className="rounded-xl border border-gray-200 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {investment.planName}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        Investment ID: {investment.id}
                      </p>
                    </div>

                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                      {investment.status}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="text-xs text-gray-500">Amount Invested</p>
                      <p className="mt-1 font-bold text-slate-900">
                        {formatCurrency(investment.amount)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">
                        Projected Returns
                      </p>
                      <p className="mt-1 font-bold text-emerald-600">
                        {formatCurrency(investment.expectedReturn)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Duration</p>
                      <p className="mt-1 flex items-center gap-2 font-semibold text-slate-800">
                        <Clock size={16} />
                        {investment.duration} days
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Return Rate</p>
                      <p className="mt-1 font-bold text-slate-900">
                        {investment.returnRate}%
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-6 border-t border-gray-100 pt-4 text-sm text-gray-500">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      Started: {formatDate(investment.startDate)}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      Ends: {formatDate(investment.endDate)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <p className="mt-6 text-xs leading-6 text-gray-500">
          Demo notice: These are locally stored sample investment records.
          Projected returns are illustrative only, not guaranteed or
          verified investment earnings. No real investment or payment
          processing takes place.
        </p>
      </main>
    </div>
  );
}
