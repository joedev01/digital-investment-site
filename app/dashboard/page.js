
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
  TrendingUp,
  Wallet,
  LogOut,
  User,
  ShieldCheck,
  ArrowLeft,
  Bell,
} from "lucide-react";

import { getCurrentUser, logoutUser } from "@/utils/auth";

import {
  getUnreadUserNotificationCount,
} from "@/utils/userNotifications";

export default function DashboardPage() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [isAdminPreview, setIsAdminPreview] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Load unread notification count
  function loadUnreadCount(userId) {
    if (!userId) return;

    setUnreadCount(
      getUnreadUserNotificationCount(userId)
    );
  }

  // Check user login and admin preview access
  useEffect(() => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      router.replace("/login");
      return;
    }

    const preview =
      new URLSearchParams(window.location.search).get("preview") === "true";

    // Allow admin to preview user dashboard
    if (currentUser.role === "admin" && preview) {
      setUser(currentUser);
      setIsAdminPreview(true);
      return;
    }

    // Redirect admin to admin dashboard normally
    if (currentUser.role === "admin") {
      router.replace("/admin/dashboard");
      return;
    }

    // Allow normal registered users
    setUser(currentUser);
    setIsAdminPreview(false);

    loadUnreadCount(currentUser.id);

  }, [router]);

  // Refresh notification count when returning to dashboard
  useEffect(() => {
    if (!user || isAdminPreview) return;

    function handleWindowFocus() {
      loadUnreadCount(user.id);
    }

    window.addEventListener("focus", handleWindowFocus);

    return () => {
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, [user, isAdminPreview]);

  // Logout function
  function handleLogout() {
    logoutUser();
    router.replace("/login");
  }

  // Loading screen
  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-slate-500">
          Loading your dashboard...
        </p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">

      {/* HEADER */}
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
              <TrendingUp size={23} />
            </div>

            <span className="text-xl font-bold text-brand">
              Wealth<span className="text-accent">Point</span>
            </span>
          </Link>

          {/* HEADER BUTTONS */}
          <div className="flex items-center gap-3">

            {!isAdminPreview && (
              <Link
                href="/notifications"
                onClick={() => loadUnreadCount(user.id)}
                aria-label={`Notifications, ${unreadCount} unread`}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border text-slate-600 transition hover:border-accent hover:text-accent"
              >
                <Bell size={21} />

                {unreadCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </Link>
            )}

            {isAdminPreview ? (
              <button
                onClick={() => router.push("/admin/dashboard")}
                className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <ArrowLeft size={17} />
                Back to Admin
              </button>
            ) : (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-red-300 hover:text-red-500"
              >
                <LogOut size={17} />
                Logout
              </button>
            )}

          </div>
        </div>
      </header>

      {/* DASHBOARD CONTENT */}
      <div className="mx-auto max-w-7xl px-6 py-12">

        {/* ADMIN PREVIEW NOTICE */}
        {isAdminPreview && (
          <div className="mb-8 rounded-xl border border-blue-200 bg-blue-50 px-5 py-4 text-sm text-blue-800">
            You are viewing the user dashboard as an administrator.
            Your admin session is still active.
          </div>
        )}

        {/* WELCOME SECTION */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="text-sm text-slate-500">
              Personal dashboard
            </p>

            <h1 className="mt-2 text-3xl font-bold text-brand">
              Welcome, {user.name}!
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Here's your WealthPoint account overview.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3">
            <div className="rounded-full bg-emerald-100 p-2 text-accent">
              <User size={19} />
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Account email
              </p>

              <p className="text-sm font-semibold text-brand">
                {user.email}
              </p>
            </div>
          </div>

        </div>

        {/* WELCOME CARD */}
        <div className="mt-10 rounded-3xl bg-gradient-to-r from-brand to-[#1B3659] p-8 text-white sm:p-10">

          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">

            <div>
              <p className="text-sm text-slate-300">
                Welcome to your financial journey
              </p>

              <h2 className="mt-3 text-3xl font-bold">
                Your WealthPoint account is ready.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
                This is your personal space to explore the platform
                and follow your account activity.
              </p>
            </div>

            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-accent text-white">
              <ShieldCheck size={42} />
            </div>

          </div>
        </div>

        {/* WALLET AND INVESTMENT BUTTONS */}
        <div className="mt-8 flex flex-wrap gap-4">

          <Link
            href="/wallet"
            className="inline-flex items-center gap-3 rounded-xl bg-accent px-6 py-4 font-semibold text-white transition hover:opacity-90"
          >
            <Wallet size={20} />
            Open My Wallet
          </Link>

          <Link
            href="/plans"
            className="inline-flex items-center gap-3 rounded-xl bg-emerald-600 px-6 py-4 font-semibold text-white transition hover:bg-emerald-700"
          >
            <TrendingUp size={20} />
            View Investment Plans
          </Link>

          <Link
            href="/my-investments"
            className="inline-flex items-center gap-3 rounded-xl bg-emerald-500 px-6 py-4 font-semibold text-white transition hover:bg-emerald-600"
          >
            <TrendingUp size={20} />
            My Investments
          </Link>

        </div>

        {/* ACCOUNT CARDS */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">

          {/* ACCOUNT STATUS */}
          <div className="rounded-2xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Account status
              </p>

              <ShieldCheck className="text-accent" size={22} />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-brand">
              Registered
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Your demo account has been created.
            </p>
          </div>

          {/* PORTFOLIO */}
          <div className="rounded-2xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Portfolio
              </p>

              <TrendingUp className="text-accent" size={22} />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-brand">
              Not configured
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              No investment data is available yet.
            </p>
          </div>

          {/* WALLET */}
          <div className="rounded-2xl border border-border bg-white p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Wallet
              </p>

              <Wallet className="text-accent" size={22} />
            </div>

            <h3 className="mt-5 text-2xl font-bold text-brand">
              Not configured
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Wallet features will be added later.
            </p>
          </div>

        </div>

        {/* ACCOUNT INFORMATION */}
        <div className="mt-10 rounded-2xl border border-border bg-white p-7">

          <h3 className="text-xl font-bold text-brand">
            Account information
          </h3>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">

            <div>
              <p className="text-xs text-slate-400">
                Full name
              </p>

              <p className="mt-2 font-semibold text-brand">
                {user.name}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Email address
              </p>

              <p className="mt-2 font-semibold text-brand">
                {user.email}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Account role
              </p>

              <p className="mt-2 font-semibold capitalize text-brand">
                {user.role}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">
                Account ID
              </p>

              <p className="mt-2 break-all font-semibold text-brand">
                {user.id}
              </p>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}
