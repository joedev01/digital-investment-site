
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  TrendingUp,
  Wallet,
  Clock,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  LogOut,
} from "lucide-react";

import { getCurrentUser, logoutUser } from "@/utils/auth";
import {
  getWalletData,
  addWalletTransaction,
} from "@/utils/wallet";
import { createInvestment } from "@/utils/investments";

const investmentPlans = [
  {
    id: "starter",
    name: "Starter Plan",
    minimum: 10000,
    duration: 30,
    returnRate: 5,
    description: "A simple starting point for exploring investment tracking.",
  },
  {
    id: "growth",
    name: "Growth Plan",
    minimum: 50000,
    duration: 60,
    returnRate: 12,
    description: "A longer-term plan for exploring growth opportunities.",
  },
  {
    id: "premium",
    name: "Premium Plan",
    minimum: 100000,
    duration: 90,
    returnRate: 20,
    description: "A longer-term option with a higher sample projection.",
  },
];

export default function InvestmentsPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState({
    balance: 0,
    transactions: [],
  });
  const [selectedPlanId, setSelectedPlanId] = useState("starter");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const selectedPlan = investmentPlans.find(
    (plan) => plan.id === selectedPlanId
  );

  const formatMoney = (value) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(Number(value) || 0);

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
    setWallet(getWalletData(currentUser.id));

    const planFromUrl = new URLSearchParams(
      window.location.search
    ).get("plan");

    if (investmentPlans.some((plan) => plan.id === planFromUrl)) {
      setSelectedPlanId(planFromUrl);
    }

    setLoading(false);
  }, [router]);

  function handleLogout() {
    logoutUser();
    router.replace("/login");
  }

  function handleInvestment() {
    setMessage("");

    if (!user || !selectedPlan) {
      setMessage("Please select a valid investment plan.");
      setMessageType("error");
      return;
    }

    const investmentAmount = Number(amount);

    if (
      !Number.isFinite(investmentAmount) ||
      investmentAmount <= 0
    ) {
      setMessage("Please enter a valid investment amount.");
      setMessageType("error");
      return;
    }

    if (investmentAmount < selectedPlan.minimum) {
      setMessage(
        `The minimum amount for this plan is ${formatMoney(selectedPlan.minimum)}.`
      );
      setMessageType("error");
      return;
    }

    const currentWallet = getWalletData(user.id);

    if (investmentAmount > currentWallet.balance) {
      setMessage(
        "Insufficient wallet balance. Please add demo funds to your wallet first."
      );
      setMessageType("error");
      return;
    }

    setProcessing(true);

    // Deduct the demo investment amount from the wallet.
    const withdrawal = addWalletTransaction(
      user.id,
      "investment",
      investmentAmount
    );

    if (!withdrawal.success) {
      setMessage(withdrawal.message);
      setMessageType("error");
      setProcessing(false);
      return;
    }

    // Save the investment record.
    const result = createInvestment(
      user,
      selectedPlan,
      investmentAmount
    );

    if (!result.success) {
      // Return the demo amount if investment creation fails.
      const refund = addWalletTransaction(
        user.id,
        "deposit",
        investmentAmount
      );

      setWallet(getWalletData(user.id));
      setMessage(
        refund.success
          ? result.message
          : "Investment could not be saved. Please check your wallet."
      );
      setMessageType("error");
      setProcessing(false);
      return;
    }

    setWallet(getWalletData(user.id));
    setAmount("");
    setMessage("Your demo investment was created successfully!");
    setMessageType("success");
    setProcessing(false);
  }

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-slate-500">Loading investment page...</p>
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
              className="hidden text-sm font-semibold text-slate-600 hover:text-emerald-600 sm:block"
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

      <div className="mx-auto max-w-7xl px-6 py-12">
        <Link
          href="/plans"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
        >
          <ArrowLeft size={17} />
          Back to Investment Plans
        </Link>

        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">
            WealthPoint Investments
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Start Your Investment
          </h1>

          <p className="mt-3 text-slate-500">
            Select a plan and enter the amount you want to invest.
          </p>
        </div>

        {/* Wallet Balance */}
        <div className="mb-8 rounded-2xl bg-slate-950 p-7 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/10 p-3">
              <Wallet size={24} />
            </div>

            <div>
              <p className="text-sm text-slate-300">
                Available Demo Wallet Balance
              </p>

              <h2 className="mt-1 text-3xl font-bold">
                {formatMoney(wallet.balance)}
              </h2>
            </div>
          </div>

          <Link
            href="/wallet"
            className="mt-5 inline-flex rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Open Wallet
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Investment Form */}
          <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-3">
            <h2 className="text-xl font-bold text-slate-900">
              Investment Details
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Choose your preferred demonstration plan.
            </p>

            <div className="mt-7">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Select Investment Plan
              </label>

              <select
                value={selectedPlanId}
                onChange={(event) => setSelectedPlanId(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-4 text-slate-800 outline-none focus:border-emerald-500"
              >
                {investmentPlans.map((plan) => (
                  <option key={plan.id} value={plan.id}>
                    {plan.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 rounded-xl bg-emerald-50 p-5">
              <h3 className="font-bold text-emerald-900">
                {selectedPlan.name}
              </h3>

              <p className="mt-2 text-sm text-emerald-800">
                {selectedPlan.description}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-emerald-700">
                    Minimum Amount
                  </p>
                  <p className="mt-1 font-bold text-emerald-900">
                    {formatMoney(selectedPlan.minimum)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-emerald-700">
                    Duration
                  </p>
                  <p className="mt-1 font-bold text-emerald-900">
                    {selectedPlan.duration} days
                  </p>
                </div>

                <div>
                  <p className="text-xs text-emerald-700">
                    Sample Return
                  </p>
                  <p className="mt-1 font-bold text-emerald-900">
                    {selectedPlan.returnRate}%
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Investment Amount (₦)
              </label>

              <input
                type="number"
                min={selectedPlan.minimum}
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder={`Minimum ${formatMoney(selectedPlan.minimum)}`}
                className="w-full rounded-xl border border-slate-200 px-4 py-4 text-slate-800 outline-none focus:border-emerald-500"
              />

              <p className="mt-2 text-xs text-slate-500">
                Minimum investment: {formatMoney(selectedPlan.minimum)}
              </p>
            </div>

            {amount && Number(amount) > 0 && (
              <div className="mt-5 rounded-xl bg-slate-50 p-5">
                <p className="text-sm text-slate-500">
                  Estimated sample return
                </p>

                <h3 className="mt-2 text-2xl font-bold text-emerald-600">
                  {formatMoney(
                    Number(amount) * (selectedPlan.returnRate / 100)
                  )}
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Illustrative calculation only, not a promised profit.
                </p>
              </div>
            )}

            {message && (
              <div
                className={`mt-6 rounded-xl p-4 text-sm ${
                  messageType === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            <button
              type="button"
              onClick={handleInvestment}
              disabled={processing}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <TrendingUp size={19} />
              {processing ? "Processing..." : "Confirm Demo Investment"}
            </button>
          </section>

          {/* Summary */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-2">
            <h2 className="text-xl font-bold text-slate-900">
              Investment Summary
            </h2>

            <div className="mt-7 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-500">Selected Plan</span>
                <span className="text-sm font-semibold text-slate-800">
                  {selectedPlan.name}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-500">Amount</span>
                <span className="text-sm font-semibold text-slate-800">
                  {formatMoney(amount)}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-500">Duration</span>
                <span className="text-sm font-semibold text-slate-800">
                  {selectedPlan.duration} days
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-slate-500">Projected Rate</span>
                <span className="text-sm font-semibold text-emerald-600">
                  {selectedPlan.returnRate}%
                </span>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Clock size={18} className="text-emerald-600" />
                  Sample investment period
                </div>

                <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
                  <CheckCircle2 size={18} className="text-emerald-600" />
                  Saved to your investment records
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <ShieldCheck size={22} className="text-amber-700" />

              <p className="mt-3 text-sm font-semibold text-amber-900">
                Demo Investment Notice
              </p>

              <p className="mt-2 text-xs leading-6 text-amber-800">
                This is a simulated investment feature. It uses browser
                storage and demo wallet balances. No real money is invested
                and no returns are guaranteed.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
