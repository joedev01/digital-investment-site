
"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  TrendingUp,
  Wallet,
  ChartNoAxesCombined,
  CircleDollarSign,
  LockKeyhole,
  Headphones,
  CheckCircle2,
  ChevronRight,
  Globe2,
  Zap,
} from "lucide-react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const features = [
    {
      icon: ShieldCheck,
      title: "Security comes first",
      description:
        "A security-focused experience designed to help protect account information and give you greater peace of mind.",
    },
    {
      icon: TrendingUp,
      title: "Track your growth",
      description:
        "Follow your portfolio activity and explore your financial progress through a clear dashboard.",
    },
    {
      icon: Wallet,
      title: "Manage with ease",
      description:
        "Keep your account overview, investment activity and transactions organized in one place.",
    },
    {
      icon: Headphones,
      title: "Support when needed",
      description:
        "Find helpful guidance and support whenever you need assistance navigating your account.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Create your account",
      description:
        "Sign up with your details and set up your personal WealthPoint account.",
    },
    {
      number: "02",
      title: "Explore your options",
      description:
        "Discover the platform, explore available investment categories and review the details.",
    },
    {
      number: "03",
      title: "Track your progress",
      description:
        "Use your dashboard to monitor activity and keep your financial information organized.",
    },
  ];

  const plans = [
    {
      name: "Starter",
      description: "A simple starting point for exploring the platform.",
      icon: Wallet,
      features: [
        "Personal account dashboard",
        "Portfolio overview",
        "Activity tracking",
      ],
    },
    {
      name: "Growth",
      description: "A more detailed experience for growing portfolios.",
      icon: TrendingUp,
      popular: true,
      features: [
        "Everything in Starter",
        "Detailed portfolio insights",
        "Investment activity overview",
      ],
    },
    {
      name: "Premium",
      description: "An enhanced platform experience with more visibility.",
      icon: ChartNoAxesCombined,
      features: [
        "Everything in Growth",
        "Advanced account overview",
        "Priority support experience",
      ],
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-brand">

      {/* NAVIGATION */}
      <header className="relative z-50 w-full border-b border-white/10 bg-[#193B55]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
              <TrendingUp size={23} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-white">
              Wealth<span className="text-accent">Point</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-9 md:flex">
            <a href="#home" className="text-sm text-slate-300 transition hover:text-accent">
              Home
            </a>

            <a href="#about" className="text-sm text-slate-300 transition hover:text-accent">
              About
            </a>

            <a href="#features" className="text-sm text-slate-300 transition hover:text-accent">
              Features
            </a>

            <a href="#plans" className="text-sm text-slate-300 transition hover:text-accent">
              Plans
            </a>

            <a href="#contact" className="text-sm text-slate-300 transition hover:text-accent">
              Contact
            </a>
          </nav>

          {/* DESKTOP BUTTONS */}
          <div className="hidden items-center gap-5 md:flex">
            <Link
              href="/login"
              className="text-sm font-semibold text-white transition hover:text-accent"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-white transition hover:bg-accent-dark"
            >
              Get Started
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="border-t border-white/10 bg-[#193B55] px-6 py-6 md:hidden">
            <nav className="flex flex-col gap-5">
              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["Features", "#features"],
                ["Plans", "#plans"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-slate-200 hover:text-accent"
                >
                  {label}
                </a>
              ))}

              <div className="flex flex-col gap-3 border-t border-white/10 pt-5">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-white"
                >
                  Sign in
                </Link>

                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full bg-accent px-6 py-3 text-center text-sm font-bold text-white"
                >
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-[#193B55] via-[#24536A] to-[#17364F] pt-0 text-white"
      >
        {/* BACKGROUND DECORATION */}
        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-accent/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-12 lg:grid-cols-2 lg:px-10 lg:pb-32 lg:pt-16">

          {/* HERO TEXT */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span className="text-xs font-semibold tracking-wide text-emerald-300">
                YOUR FINANCIAL JOURNEY STARTS HERE
              </span>
            </div>

            <h1 className="max-w-2xl text-5xl font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Build your future.
              <span className="mt-2 block text-accent">
                Grow with confidence.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Take control of your financial journey with a smarter,
              simpler way to explore investments, manage your account
              and follow your progress.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 font-bold text-white shadow-lg shadow-accent/20 transition hover:-translate-y-1 hover:bg-accent-dark"
              >
                Create Free Account
                <ArrowRight size={19} />
              </Link>

              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-accent hover:text-accent"
              >
                Discover More
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-accent" />
                Easy account setup
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-accent" />
                Simple dashboard
              </div>
            </div>
          </div>

          {/* HERO DASHBOARD PREVIEW */}
          <div className="relative mx-auto w-full max-w-lg">

            <div className="absolute -right-5 -top-7 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />

            <div className="relative rounded-3xl border border-white/10 bg-white/10 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-6">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">
                    WealthPoint Preview
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    Your overview
                  </h3>
                </div>

                <div className="rounded-xl bg-accent/20 p-3 text-accent">
                  <ChartNoAxesCombined size={23} />
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-white/10 bg-[#0C192B] p-6">
                <p className="text-sm text-slate-400">
                  Portfolio value
                </p>

                <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
                  $24,850.00
                </h2>

                <div className="mt-3 flex items-center gap-2 text-sm text-emerald-400">
                  <TrendingUp size={17} />
                  <span>Illustrative dashboard preview</span>
                </div>

                {/* DECORATIVE CHART */}
                <div className="mt-8 flex h-32 items-end gap-2">
                  {[35, 48, 40, 65, 52, 75, 60, 88, 72, 100, 83, 94].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-accent/40 to-accent"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>

                <div className="mt-3 flex justify-between text-xs text-slate-500">
                  <span>JAN</span>
                  <span>MAR</span>
                  <span>MAY</span>
                  <span>JUL</span>
                  <span>SEP</span>
                  <span>DEC</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="mb-3 flex items-center gap-2 text-slate-400">
                    <Wallet size={17} />
                    <span className="text-xs">Investments</span>
                  </div>
                  <p className="text-xl font-bold text-white">
                    $18,400
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="mb-3 flex items-center gap-2 text-slate-400">
                    <CircleDollarSign size={17} />
                    <span className="text-xs">Available</span>
                  </div>
                  <p className="text-xl font-bold text-white">
                    $6,450
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-slate-400">
                Illustrative figures only. Not actual customer balances.
              </p>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-white p-4 shadow-xl sm:flex">
              <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
                <ShieldCheck size={23} />
              </div>

              <div>
                <p className="text-sm font-bold text-brand">
                  Account focused
                </p>
                <p className="text-xs text-slate-500">
                  Designed with security in mind
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM STATS */}
        <div className="border-t border-white/10 bg-white/[0.03]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 sm:grid-cols-4 lg:px-10">
            {[
              ["01", "Simple onboarding"],
              ["24/7", "Account access"],
              ["100%", "Digital experience"],
              ["One", "Unified dashboard"],
            ].map(([value, label]) => (
              <div key={label} className="text-center">
                <h3 className="text-2xl font-bold text-accent">
                  {value}
                </h3>
                <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-white py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
              About WealthPoint
            </span>

            <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-brand sm:text-5xl">
              A clearer way to manage your financial journey.
            </h2>

            <p className="mt-7 leading-8 text-slate-500">
              WealthPoint brings your account information and
              investment experience together in one convenient
              digital platform.
            </p>

            <p className="mt-4 leading-8 text-slate-500">
              Whether you're exploring investment opportunities
              or keeping track of your financial activity, our
              goal is to make the experience simple and easy to
              understand.
            </p>

            <Link
              href="/register"
              className="mt-9 inline-flex items-center gap-2 font-bold text-brand transition hover:text-accent"
            >
              Get started today
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <div className="rounded-3xl bg-brand p-8 text-white sm:p-10">
              <div className="mb-8 inline-flex rounded-2xl bg-accent/15 p-4 text-accent">
                <Globe2 size={32} />
              </div>

              <h3 className="text-3xl font-bold">
                Your goals.
                <span className="block text-accent">
                  Your financial journey.
                </span>
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                Stay informed, stay organized and keep your
                financial goals in focus.
              </p>

              <div className="mt-10 border-t border-white/10 pt-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent">
                    <Zap size={22} />
                  </div>
                  <div>
                    <p className="font-bold">One platform</p>
                    <p className="text-sm text-slate-400">
                      A more organized experience
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
              Why WealthPoint
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-brand sm:text-5xl">
              Everything you need in one place.
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Enjoy a simple, organized and convenient financial
              management experience.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-3xl border border-border bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-xl hover:shadow-brand/5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-accent transition group-hover:bg-accent group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-brand">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
              Getting started
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-brand sm:text-5xl">
              Three simple steps.
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Getting started with WealthPoint is designed to
              be straightforward.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-border p-8"
              >
                <span className="text-5xl font-bold text-emerald-100">
                  {step.number}
                </span>

                <h3 className="mt-7 text-xl font-bold text-brand">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS SECTION */}
      <section id="plans" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-accent">
              Explore the platform
            </span>

            <h2 className="mt-5 text-4xl font-bold tracking-tight text-brand sm:text-5xl">
              Find your starting point.
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Explore the different account experiences available
              on our platform.
            </p>
          </div>

          <div className="mt-16 grid gap-7 lg:grid-cols-3">
            {plans.map((plan) => {
              const Icon = plan.icon;

              return (
                <div
                  key={plan.name}
                  className={`relative rounded-3xl border bg-white p-8 ${
                    plan.popular
                      ? "border-accent shadow-xl shadow-accent/10"
                      : "border-border"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-4 left-8 rounded-full bg-accent px-5 py-2 text-xs font-bold text-white">
                      POPULAR EXPERIENCE
                    </span>
                  )}

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-accent">
                    <Icon size={27} />
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-brand">
                    {plan.name}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-7 text-slate-500">
                    {plan.description}
                  </p>

                  <div className="my-7 border-t border-border" />

                  <div className="space-y-5">
                    {plan.features.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 text-sm text-slate-600"
                      >
                        <CheckCircle2
                          size={18}
                          className="shrink-0 text-accent"
                        />
                        {item}
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/register"
                    className={`mt-9 flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold transition ${
                      plan.popular
                        ? "bg-accent text-white hover:bg-accent-dark"
                        : "border border-border text-brand hover:border-accent hover:text-accent"
                    }`}
                  >
                    Get Started
                    <ArrowRight size={17} />
                  </Link>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs leading-6 text-slate-400">
            These are illustrative platform experience tiers,
            not live investment products or guaranteed returns.
          </p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="bg-brand py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent">
            <LockKeyhole size={30} />
          </div>

          <h2 className="mt-8 text-4xl font-bold leading-tight sm:text-5xl">
            Your next chapter starts
            <span className="block text-accent">with one decision.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Create your WealthPoint account and discover a more
            organized way to manage your financial journey.
          </p>

          <Link
            href="/register"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-9 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-accent-dark"
          >
            Create Your Account
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#07101F] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white">
                  <TrendingUp size={23} />
                </div>

                <span className="text-2xl font-bold">
                  Wealth<span className="text-accent">Point</span>
                </span>
              </Link>

              <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
                A modern digital platform designed to make
                financial account management simpler and more
                convenient.
              </p>
            </div>

            <div>
              <h3 className="font-bold">Quick Links</h3>

              <div className="mt-6 flex flex-col gap-4 text-sm text-slate-400">
                <a href="#home" className="hover:text-accent">Home</a>
                <a href="#about" className="hover:text-accent">About Us</a>
                <a href="#features" className="hover:text-accent">Features</a>
                <a href="#plans" className="hover:text-accent">Plans</a>
              </div>
            </div>

            <div>
              <h3 className="font-bold">Your Account</h3>

              <div className="mt-6 flex flex-col gap-4 text-sm text-slate-400">
                <Link href="/register" className="hover:text-accent">
                  Create Account
                </Link>

                <Link href="/login" className="hover:text-accent">
                  Sign In
                </Link>

                <Link href="/login" className="hover:text-accent">
                  User Dashboard
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
            <p>
              © 2026 WealthPoint. All rights reserved.
            </p>

            <p>
              A digital platform prototype. No real investment
              transactions are currently supported.
            </p>
          </div>
        </div>
      </footer>

    </main>
  );
}
