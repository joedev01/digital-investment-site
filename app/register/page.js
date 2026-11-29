
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  TrendingUp,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import { registerUser } from "@/utils/auth";

export default function RegisterPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // Update form fields
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Handle registration
  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const result = registerUser(formData);

      if (!result.success) {
        setError(result.message);
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen bg-background">

      {/* LEFT SIDE */}
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-brand p-12 text-white lg:flex">

        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-accent/20 blur-[100px]" />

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
            YOUR FINANCIAL JOURNEY STARTS HERE
          </div>

          <h1 className="text-5xl font-bold leading-tight">
            Make room for a
            <span className="block text-accent">
              brighter future.
            </span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Join WealthPoint and experience a simpler way to
            organize your financial journey.
          </p>

          <div className="mt-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="rounded-xl bg-accent/20 p-3 text-accent">
              <ShieldCheck size={25} />
            </div>

            <div>
              <p className="font-bold">Your account, your control</p>
              <p className="mt-1 text-sm text-slate-400">
                A personalized account experience.
              </p>
            </div>
          </div>
        </div>

        <p className="relative text-xs text-slate-500">
          © 2026 WealthPoint.
          All rights reserved.
        </p>
      </section>

      {/* RIGHT SIDE - FORM */}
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
              Get started
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand">
              Create your account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your details below to create your WealthPoint account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-9 space-y-5">

            {/* FULL NAME */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-brand">
                Full name
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border border-border bg-white py-4 pl-12 pr-4 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
                />
              </div>
            </div>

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
              <label className="mb-2 block text-sm font-semibold text-brand">
                Password
              </label>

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
                  placeholder="Create a password"
                  required
                  minLength={8}
                  autoComplete="new-password"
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

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-brand">
                Confirm password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-border bg-white py-4 pl-12 pr-12 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/10"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-accent py-4 font-bold text-white transition hover:bg-accent-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating account..." : "Create Account"}
              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-accent hover:text-accent-dark"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-8 text-center text-xs leading-6 text-slate-400">
            By creating an account, you acknowledge that WealthPoint
            is currently a demonstration platform.
          </p>

        </div>
      </section>
    </main>
  );
}
