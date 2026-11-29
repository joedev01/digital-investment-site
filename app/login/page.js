
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  TrendingUp,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { loginUser, ADMIN_EMAIL, ADMIN_PASSWORD } from "@/utils/auth";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = loginUser(
        formData.email,
        formData.password
      );

      if (!result.success) {
        setError(result.message);
        setLoading(false);
        return;
      }

      if (result.user.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("Unable to sign in. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen bg-background">

      {/* LEFT SIDE */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-brand p-12 text-white lg:flex">

        <div className="absolute -left-32 bottom-20 h-96 w-96 rounded-full bg-accent/20 blur-[100px]" />

        <Link href="/" className="relative flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent">
            <TrendingUp size={25} />
          </div>

          <span className="text-2xl font-bold">
            Wealth<span className="text-accent">Point</span>
          </span>
        </Link>

        <div className="relative max-w-lg">
          <div className="mb-6 inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold text-accent">
            WELCOME BACK
          </div>

          <h1 className="text-5xl font-bold leading-tight">
            Your financial
            <span className="block text-accent">
              journey continues.
            </span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Sign in to access your personal dashboard and
            manage your WealthPoint account.
          </p>

          <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="rounded-xl bg-accent/20 p-3 text-accent">
              <ShieldCheck size={25} />
            </div>

            <div>
              <p className="font-bold">Your account awaits</p>
              <p className="mt-1 text-sm text-slate-400">
                Continue where you left off.
              </p>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-slate-500">
          © 2026 WealthPoint.
          All rights reserved.
        </p>
      </section>

      {/* RIGHT SIDE */}
      <section className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">

        <div className="w-full max-w-md">

          <Link href="/" className="mb-10 flex items-center gap-2 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
              <TrendingUp size={22} />
            </div>

            <span className="text-xl font-bold text-brand">
              Wealth<span className="text-accent">Point</span>
            </span>
          </Link>

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Welcome back
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand">
              Sign in to your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your email and password to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-9 space-y-6">

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-brand">
                Email address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-border bg-white py-4 pl-12 pr-4 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-semibold text-brand">
                  Password
                </label>
              </div>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-border bg-white py-4 pl-12 pr-12 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-accent py-4 font-bold text-white transition hover:bg-accent-dark disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-accent hover:text-accent-dark"
            >
              Create one
            </Link>
          </p>

          {/* DEMO ADMIN LOGIN */}
          <div className="mt-8 rounded-xl border border-border bg-white p-4">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              Demo administrator access
            </p>

            <p className="text-sm text-brand">
              Email: {ADMIN_EMAIL}
            </p>

            <p className="mt-1 text-sm text-brand">
              Password: {ADMIN_PASSWORD}
            </p>

            <p className="mt-3 text-xs leading-5 text-slate-400">
              For local development only. Use these credentials
              to preview the admin dashboard.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}
