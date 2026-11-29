
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  TrendingUp,
  Clock,
  Wallet,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  LogOut,
} from "lucide-react";

import { getCurrentUser, logoutUser } from "@/utils/auth";

const investmentPlans = [
  {
    id: "starter",
    name: "Starter Plan",
    minimum: 10000,
    duration: 30,
    returnRate: 5,
    description: "A simple starting point for exploring investment tracking.",
    features: [
      "Minimum investment of ₦10,000",
      "30-day investment period",
      "Projected return of 5%",
      "Investment tracking",
    ],
  },
  {
    id: "growth",
    name: "Growth Plan",
    minimum: 50000,
    duration: 60,
    returnRate: 12,
    description: "A longer-term plan for users exploring growth opportunities.",
    popular: true,
    features: [
      "Minimum investment of ₦50,000",
      "60-day investment period",
      "Projected return of 12%",
      "Investment tracking",
    ],
  },
  {
    id: "premium",
    name: "Premium Plan",
    minimum: 100000,
    duration: 90,
    returnRate: 20,
    description: "A longer-term option for users exploring higher projections.",
    features: [
      "Minimum investment of ₦100,000",
      "90-day investment period",
      "Projected return of 20%",
      "Investment tracking",
    ],
  },
];

export default function PlansPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);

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
  }, [router]);

  function handleLogout() {
    logoutUser();
    router.replace("/login");
  }

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">Loading investment plans...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <TrendingUp size={23} />
            </div>

            <span className="text-xl font-bold text-slate-900">
              Wealth<span className="text-emerald-600">Point</span>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 sm:block"
            >
              Dashboard
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-600"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Page Introduction */}
      <section className="bg-slate-950 px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
            WealthPoint Opportunities
          </p>

          <h1 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
            Explore Our Investment Plans
          </h1>

          <p className="mt-5 max-w-2xl leading-7 text-slate-300">
            Explore the available demo plans, compare their durations and
            projected returns, and learn how investment tracking will work.
          </p>
        </div>
      </section>

      {/* Investment Plans */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">
            Choose Your Plan
          </h2>

          <p className="mt-3 text-slate-500">
            Compare the available demonstration plans below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {investmentPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                plan.popular
                  ? "border-emerald-500 ring-2 ring-emerald-100"
                  : "border-slate-200"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1 text-xs font-bold text-white">
                  POPULAR
                </span>
              )}

              <h3 className="text-2xl font-bold text-slate-900">
                {plan.name}
              </h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                {plan.description}
              </p>

              <div className="mt-7 border-b border-slate-100 pb-6">
                <p className="text-sm text-slate-500">Minimum Investment</p>

                <h4 className="mt-2 text-3xl font-bold text-emerald-600">
                  {formatMoney(plan.minimum)}
                </h4>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Clock size={18} className="text-emerald-600" />
                  {plan.duration} days duration
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <TrendingUp size={18} className="text-emerald-600" />
                  {plan.returnRate}% projected return
                </div>

                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    {feature}
                  </div>
                ))}
              </div>

              <button
                onClick={() =>
                  router.push(`/investments?plan=${plan.id}`)
                }
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 font-semibold transition ${
                  plan.popular
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-slate-900 text-white hover:bg-slate-700"
                }`}
              >
                Explore This Plan
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Important Notice */}
        <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={23}
              className="mt-1 shrink-0 text-amber-700"
            />

            <div>
              <h3 className="font-bold text-amber-900">
                Demonstration Plans Only
              </h3>

              <p className="mt-2 text-sm leading-6 text-amber-800">
                These amounts, durations and projected returns are sample
                figures for developing and testing WealthPoint. They are not
                verified investment products, guaranteed profits or an offer
                to invest real money. No real funds should be deposited.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
