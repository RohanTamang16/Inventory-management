import {
  ArrowLeft,
  Building2,
  Eye,
  LockKeyhole,
  Mail,
  Package,
  ShieldCheck,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";

const SignupPage = () => {
  return (
    <div className="h-screen w-full overflow-hidden bg-slate-950 p-3 sm:p-4">

      <div className="mx-auto grid h-full w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl lg:grid-cols-2">

        {/* ================= LEFT SIDE ================= */}
        <div className="relative hidden overflow-hidden bg-slate-900 p-10 text-white lg:flex lg:flex-col lg:justify-between">

          {/* Background decoration */}
          <div className="absolute -right-32 -top-32 size-80 rounded-full bg-indigo-500/20 blur-3xl" />

          <div className="absolute -bottom-32 -left-32 size-80 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative z-10">

            {/* Logo */}
            <Link
              to="/login"
              className="flex w-fit items-center gap-3"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-indigo-500">
                <Package size={21} />
              </div>

              <div>
                <h1 className="text-base font-bold">
                  StockFlow
                </h1>

                <p className="text-[11px] text-slate-400">
                  Inventory Management
                </p>
              </div>
            </Link>

            {/* Hero */}
            <div className="mt-24 max-w-md">

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
                User Portal
              </p>

              <h2 className="text-4xl font-bold leading-tight">
                Take control of your inventory.
              </h2>

              <p className="mt-5 text-sm leading-6 text-slate-400">
                Create your account and manage products, stock, orders,
                suppliers and reports from one place.
              </p>

            </div>

          </div>

          {/* Security */}
          <div className="relative z-10 flex items-center gap-2 text-xs text-slate-400">

            <ShieldCheck
              size={16}
              className="text-emerald-400"
            />

            Secure user environment

          </div>

        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="flex h-full min-h-0 items-center justify-center overflow-hidden px-5 py-5 sm:px-8 lg:px-10">

          <div className="w-full max-w-sm">

            {/* Back */}
            <Link
              to="/login"
              className="mb-4 flex w-fit items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-slate-900"
            >
              <ArrowLeft size={15} />
              Back to login
            </Link>

            {/* Mobile Logo */}
            <div className="mb-4 flex items-center gap-3 lg:hidden">

              <div className="flex size-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Package size={19} />
              </div>

              <div>
                <h1 className="text-sm font-bold text-slate-900">
                  StockFlow
                </h1>

                <p className="text-[10px] text-slate-500">
                  User Portal
                </p>
              </div>

            </div>

            {/* Heading */}
            <div className="mb-4">

              <h2 className="text-2xl font-bold text-slate-900">
                Create account
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Set up your profile
              </p>

            </div>

            {/* ================= FORM ================= */}
            <form className="space-y-3">

              {/* Full Name */}
              <div>

                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-medium text-slate-700"
                >
                  Full name
                </label>

                <div className="relative">

                  <User
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-xs text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
                  />

                </div>

              </div>

              {/* Company */}
              <div>

                <label
                  htmlFor="company"
                  className="mb-1.5 block text-xs font-medium text-slate-700"
                >
                  Company / Organization
                </label>

                <div className="relative">

                  <Building2
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="company"
                    type="text"
                    placeholder="Your company"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-xs text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
                  />

                </div>

              </div>

              {/* Email */}
              <div>

                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-slate-700"
                >
                  Email address
                </label>

                <div className="relative">

                  <Mail
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-xs text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
                  />

                </div>

              </div>

              {/* Password */}
              <div>

                <label
                  htmlFor="password"
                  className="mb-1.5 block text-xs font-medium text-slate-700"
                >
                  Password
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type="password"
                    placeholder="Create a strong password"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-10 text-xs text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
                  />

                  <button
                    type="button"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
                  >
                    <Eye size={16} />
                  </button>

                </div>

              </div>

              {/* Confirm Password */}
              <div>

                <label
                  htmlFor="confirmPassword"
                  className="mb-1.5 block text-xs font-medium text-slate-700"
                >
                  Confirm password
                </label>

                <div className="relative">

                  <LockKeyhole
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-xs text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10"
                  />

                </div>

              </div>

              {/* Terms */}
              <label className="flex cursor-pointer items-start gap-2 pt-1">

                <input
                  type="checkbox"
                  className="mt-0.5 size-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />

                <span className="text-[10px] leading-4 text-slate-500">
                  I agree to the terms of service and understand that
                  this account provides access to inventory management tools.
                </span>

              </label>

              {/* Submit */}
              <button
                type="button"
                className="h-10 w-full rounded-lg bg-indigo-600 text-xs font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
              >
                Create account
              </button>

            </form>

            {/* Login */}
            <p className="mt-4 text-center text-xs text-slate-500">

              Already have an account?{" "}

              <Link
                to="/"
                className="font-semibold text-indigo-600 transition hover:text-indigo-700"
              >
                Sign in
              </Link>

            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default SignupPage;