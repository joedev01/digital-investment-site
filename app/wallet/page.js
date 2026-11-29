
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  Wallet,
  ArrowLeft,
  ArrowDownLeft,
  ArrowUpRight,
  History,
  LogOut,
  TrendingUp,
} from "lucide-react";

import { getCurrentUser, logoutUser } from "@/utils/auth";
import {
  getWalletData,
  addWalletTransaction,
} from "@/utils/wallet";

export default function WalletPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState({
    balance: 0,
    transactions: [],
  });

  const [amount, setAmount] = useState("");
  const [transactionType, setTransactionType] = useState("deposit");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [loading, setLoading] = useState(true);

  // Load the logged-in user's wallet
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

    const walletData = getWalletData(currentUser.id);
    setWallet(walletData);

    setLoading(false);
  }, [router]);

  // Format amounts as Nigerian Naira
  function formatMoney(value) {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 2,
    }).format(value);
  }

  // Handle deposits and withdrawals
  function handleTransaction(event) {
    event.preventDefault();

    setMessage("");

    const result = addWalletTransaction(
      user.id,
      transactionType,
      amount
    );

    if (!result.success) {
      setMessage(result.message);
      setMessageType("error");
      return;
    }

    setWallet(result.wallet);
    setAmount("");
    setMessage(result.message);
    setMessageType("success");
  }

  // Logout
  function handleLogout() {
    logoutUser();
    router.replace("/login");
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-slate-500">Loading your wallet...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">

      {/* HEADER */}
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
              <TrendingUp size={23} />
            </div>

            <span className="text-xl font-bold text-brand">
              Wealth<span className="text-accent">Point</span>
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-500"
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* PAGE TITLE */}
        <div className="mb-8">
          <Link
            href="/dashboard"
            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-accent"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>

          <h1 className="text-3xl font-bold text-brand">
            My Wallet
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your WealthPoint demo wallet.
          </p>
        </div>

        {/* DEMO NOTICE */}
        <div className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Demo wallet: deposits and withdrawals are simulated.
          No real money is transferred.
        </div>

        {/* BALANCE CARD */}
        <div className="rounded-3xl bg-gradient-to-r from-brand to-[#1B3659] p-8 text-white shadow-lg sm:p-10">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <Wallet size={25} />
            </div>

            <p className="text-sm text-slate-200">
              Available wallet balance
            </p>
          </div>

          <h2 className="mt-6 text-4xl font-bold sm:text-5xl">
            {formatMoney(wallet.balance)}
          </h2>

          <p className="mt-4 text-sm text-slate-300">
            Account holder: {user.name}
          </p>

        </div>

        {/* TRANSACTION SECTION */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">

          {/* DEPOSIT AND WITHDRAWAL FORM */}
          <section className="rounded-2xl border border-border bg-white p-7 shadow-sm">

            <h2 className="text-xl font-bold text-brand">
              Make a Transaction
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Choose a transaction type and enter an amount.
            </p>

            {/* TRANSACTION TYPE */}
            <div className="mt-6 grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() => {
                  setTransactionType("deposit");
                  setMessage("");
                }}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-sm font-semibold transition ${
                  transactionType === "deposit"
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-border text-slate-500"
                }`}
              >
                <ArrowDownLeft size={18} />
                Deposit
              </button>

              <button
                type="button"
                onClick={() => {
                  setTransactionType("withdrawal");
                  setMessage("");
                }}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-sm font-semibold transition ${
                  transactionType === "withdrawal"
                    ? "border-red-400 bg-red-50 text-red-600"
                    : "border-border text-slate-500"
                }`}
              >
                <ArrowUpRight size={18} />
                Withdraw
              </button>

            </div>

            {/* AMOUNT FORM */}
            <form onSubmit={handleTransaction} className="mt-6">

              <label className="mb-2 block text-sm font-semibold text-brand">
                Amount (₦)
              </label>

              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
                placeholder="Enter amount"
                required
                className="w-full rounded-xl border border-border bg-white px-4 py-4 text-brand outline-none focus:border-accent"
              />

              {message && (
                <p
                  className={`mt-4 rounded-lg p-3 text-sm ${
                    messageType === "error"
                      ? "bg-red-50 text-red-600"
                      : "bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {message}
                </p>
              )}

              <button
                type="submit"
                className={`mt-6 w-full rounded-xl px-5 py-4 font-semibold text-white transition ${
                  transactionType === "deposit"
                    ? "bg-emerald-600 hover:bg-emerald-700"
                    : "bg-brand hover:opacity-90"
                }`}
              >
                {transactionType === "deposit"
                  ? "Complete Demo Deposit"
                  : "Complete Demo Withdrawal"}
              </button>

            </form>

          </section>

          {/* WALLET INFORMATION */}
          <section className="rounded-2xl border border-border bg-white p-7 shadow-sm">

            <h2 className="text-xl font-bold text-brand">
              Wallet Information
            </h2>

            <div className="mt-7 space-y-6">

              <div className="flex items-center justify-between border-b border-border pb-5">
                <span className="text-sm text-slate-500">
                  Account holder
                </span>

                <span className="text-sm font-semibold text-brand">
                  {user.name}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-border pb-5">
                <span className="text-sm text-slate-500">
                  Total transactions
                </span>

                <span className="text-sm font-semibold text-brand">
                  {wallet.transactions.length}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-border pb-5">
                <span className="text-sm text-slate-500">
                  Currency
                </span>

                <span className="text-sm font-semibold text-brand">
                  NGN (₦)
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">
                  Wallet status
                </span>

                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Active
                </span>
              </div>

            </div>

          </section>

        </div>

        {/* TRANSACTION HISTORY */}
        <section className="mt-10 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">

          <div className="border-b border-border p-6">
            <div className="flex items-center gap-3">
              <History className="text-accent" size={22} />

              <h2 className="text-xl font-bold text-brand">
                Transaction History
              </h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              Review your recent wallet transactions.
            </p>
          </div>

          {wallet.transactions.length === 0 ? (

            <div className="p-12 text-center">
              <Wallet
                size={42}
                className="mx-auto mb-4 text-slate-300"
              />

              <h3 className="font-semibold text-brand">
                No transactions yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Your wallet transactions will appear here.
              </p>
            </div>

          ) : (

            <div className="overflow-x-auto">
              <table className="w-full text-left">

                <thead className="bg-gray-50 text-sm text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Transaction</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">

                  {wallet.transactions.map((transaction) => (

                    <tr key={transaction.id}>

                      <td className="whitespace-nowrap px-6 py-5">
                        <div className="flex items-center gap-3">

                          <div className={`rounded-full p-2 ${
                            transaction.type === "deposit"
                              ? "bg-emerald-100 text-emerald-600"
                              : "bg-red-100 text-red-600"
                          }`}>
                            {transaction.type === "deposit"
                              ? <ArrowDownLeft size={18} />
                              : <ArrowUpRight size={18} />}
                          </div>

                          <span className="font-semibold capitalize text-brand">
                            {transaction.type}
                          </span>

                        </div>
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 font-semibold text-brand">
                        {formatMoney(transaction.amount)}
                      </td>

                      <td className="whitespace-nowrap px-6 py-5 text-sm text-slate-500">
                        {new Date(transaction.date).toLocaleDateString("en-NG")}
                      </td>

                      <td className="whitespace-nowrap px-6 py-5">
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {transaction.status}
                        </span>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>
            </div>

          )}

        </section>

      </div>
    </main>
  );
}
