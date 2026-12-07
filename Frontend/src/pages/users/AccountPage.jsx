import {
    Package,
    User,
    ShoppingCart,
    MapPin,
    Mail,
    Phone,
    ShieldCheck,
    Clock3,
    ChevronRight,
    LogOut,
    Heart,
    Settings,
    CreditCard,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowInitial from "../../../../../Expense Tracker/Frontend/src/components/common/ShowInitial";
import ShowName from "../../components/common/ShowName";
import ShowEmail from "../../components/common/ShowEmail";
import ShowPhoneNumber from "../../components/common/ShowPhoneNumber";

const AccountPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">

            {/* ================= NAVBAR ================= */}
            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="flex h-20 items-center justify-between gap-6">

                        {/* Logo */}
                        <Link
                            to="/homepage"
                            className="flex shrink-0 items-center gap-3"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
                                <Package size={23} />
                            </div>

                            <div className="hidden sm:block">
                                <h1 className="text-lg font-bold tracking-tight">
                                    Martify
                                </h1>

                                <p className="text-xs text-slate-500">
                                    Your neighborhood mart
                                </p>
                            </div>
                        </Link>

                        {/* Navigation */}
                        <nav className="flex items-center gap-2 sm:gap-4">

                            <Link
                                to="/products"
                                className="hidden text-sm font-medium text-slate-600 transition hover:text-indigo-600 sm:block"
                            >
                                Shop
                            </Link>

                            <Link
                                to="/orders"
                                className="hidden text-sm font-medium text-slate-600 transition hover:text-indigo-600 lg:block"
                            >
                                My Orders
                            </Link>

                            <Link
                                to="/cart"
                                className="relative flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100 hover:text-indigo-600"
                            >
                                <ShoppingCart size={21} />

                                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
                                    2
                                </span>
                            </Link>

                            <Link
                                to="/account"
                                className="flex h-11 items-center gap-2 rounded-xl bg-indigo-50 px-4 text-sm font-semibold text-indigo-600"
                            >
                                <User size={18} />

                                <span className="hidden sm:block">
                                    Account
                                </span>
                            </Link>

                        </nav>

                    </div>
                </div>
            </header>


            {/* ================= MAIN ================= */}
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* ================= PAGE HEADER ================= */}
                <div className="mb-8">

                    <p className="text-sm font-semibold text-indigo-600">
                        My account
                    </p>

                    <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                        Account overview
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage your profile, orders, addresses and account settings.
                    </p>

                </div>


                {/* ================= PROFILE CARD ================= */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="bg-linear-to-br from-indigo-600 to-violet-700 px-6 py-8 sm:px-8">

                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                            <div className="flex items-center gap-4">

                                {/* Profile Initial */}
                               <ShowInitial />

                                <div>
                                    <p className="text-sm font-medium text-indigo-100">
                                        Welcome back
                                    </p>

                                   <ShowName />

                                    <ShowEmail />
                                </div>

                            </div>

                            <Link
                                to="/account/edit"
                                className="inline-flex w-fit items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
                            >
                                Edit profile
                                <ChevronRight size={16} />
                            </Link>

                        </div>

                    </div>


                    {/* Profile Details */}
                    <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

                        <div className="flex items-center gap-3 p-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                <Mail size={18} />
                            </div>

                            <div className="min-w-0">
                                <p className="text-xs font-medium text-slate-400">
                                    Email
                                </p>

                                <ShowEmail className = 'text-slate-700' />
                            </div>
                        </div>


                        <div className="flex items-center gap-3 p-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                <Phone size={18} />
                            </div>

                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    Phone
                                </p>

                               <ShowPhoneNumber />
                            </div>
                        </div>


                        <div className="flex items-center gap-3 p-5">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                <ShieldCheck size={18} />
                            </div>

                            <div>
                                <p className="text-xs font-medium text-slate-400">
                                    Account status
                                </p>

                                <p className="mt-1 text-sm font-semibold text-emerald-600">
                                    Verified account
                                </p>
                            </div>
                        </div>

                    </div>

                </section>


                {/* ================= ACCOUNT GRID ================= */}
                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">


                    {/* ================= LEFT COLUMN ================= */}
                    <div className="space-y-6 lg:col-span-2">


                        {/* Quick Actions */}
                        <section>

                            <div className="mb-4">
                                <h3 className="text-lg font-bold text-slate-900">
                                    Quick actions
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    Quickly access the things you use most.
                                </p>
                            </div>


                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                {/* Orders */}
                                <Link
                                    to="/orders"
                                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                                            <Package size={21} />
                                        </div>

                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900">
                                                My orders
                                            </h4>

                                            <p className="mt-1 text-xs text-slate-500">
                                                View your order history
                                            </p>
                                        </div>

                                    </div>

                                    <ChevronRight
                                        size={18}
                                        className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                                    />

                                </Link>


                                {/* Wishlist */}
                                <Link
                                    to="/wishlist"
                                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                                            <Heart size={21} />
                                        </div>

                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900">
                                                Wishlist
                                            </h4>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Products you've saved
                                            </p>
                                        </div>

                                    </div>

                                    <ChevronRight
                                        size={18}
                                        className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                                    />

                                </Link>


                                {/* Addresses */}
                                <Link
                                    to="/account/addresses"
                                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                                            <MapPin size={21} />
                                        </div>

                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900">
                                                My addresses
                                            </h4>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Manage delivery addresses
                                            </p>
                                        </div>

                                    </div>

                                    <ChevronRight
                                        size={18}
                                        className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                                    />

                                </Link>


                                {/* Payment */}
                                <Link
                                    to="/account/payment"
                                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60"
                                >

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                                            <CreditCard size={21} />
                                        </div>

                                        <div>
                                            <h4 className="text-sm font-semibold text-slate-900">
                                                Payment methods
                                            </h4>

                                            <p className="mt-1 text-xs text-slate-500">
                                                Manage your payment options
                                            </p>
                                        </div>

                                    </div>

                                    <ChevronRight
                                        size={18}
                                        className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
                                    />

                                </Link>

                            </div>

                        </section>


                        {/* Recent Order */}
                        <section className="rounded-2xl border border-slate-200 bg-white">

                            <div className="flex items-center justify-between border-b border-slate-200 p-5 sm:p-6">

                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">
                                        Recent order
                                    </h3>

                                    <p className="mt-1 text-xs text-slate-500">
                                        Your latest purchase
                                    </p>
                                </div>

                                <Link
                                    to="/orders"
                                    className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                                >
                                    View all
                                </Link>

                            </div>


                            <div className="p-5 sm:p-6">

                                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                            <Package size={21} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-semibold text-slate-900">
                                                Order #MRT-1024
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                4 products · September 7, 2026
                                            </p>
                                        </div>

                                    </div>


                                    <div className="flex items-center gap-4">

                                        <div className="text-left sm:text-right">
                                            <p className="text-sm font-bold text-slate-900">
                                                Rs. 1,245
                                            </p>

                                            <span className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                                <Clock3 size={12} />
                                                Delivered
                                            </span>
                                        </div>

                                        <Link
                                            to="/orders/MRT-1024"
                                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                                        >
                                            <ChevronRight size={18} />
                                        </Link>

                                    </div>

                                </div>

                            </div>

                        </section>

                    </div>


                    {/* ================= RIGHT COLUMN ================= */}
                    <aside className="space-y-6">


                        {/* Account Settings */}
                        <section className="rounded-2xl border border-slate-200 bg-white">

                            <div className="border-b border-slate-200 p-5">

                                <h3 className="text-lg font-bold text-slate-900">
                                    Account settings
                                </h3>

                                <p className="mt-1 text-xs text-slate-500">
                                    Manage your account preferences.
                                </p>

                            </div>


                            <div className="p-3">

                                <Link
                                    to="/account/edit"
                                    className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                                >

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-indigo-50 group-hover:text-indigo-600">
                                        <User size={18} />
                                    </div>

                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-700">
                                            Personal information
                                        </p>

                                        <p className="mt-0.5 text-xs text-slate-400">
                                            Update your profile
                                        </p>
                                    </div>

                                    <ChevronRight
                                        size={17}
                                        className="text-slate-400"
                                    />

                                </Link>


                                <Link
                                    to="/account/security"
                                    className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                                >

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-indigo-50 group-hover:text-indigo-600">
                                        <ShieldCheck size={18} />
                                    </div>

                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-700">
                                            Security
                                        </p>

                                        <p className="mt-0.5 text-xs text-slate-400">
                                            Password and security
                                        </p>
                                    </div>

                                    <ChevronRight
                                        size={17}
                                        className="text-slate-400"
                                    />

                                </Link>


                                <Link
                                    to="/account/settings"
                                    className="group flex items-center gap-3 rounded-xl p-3 transition hover:bg-slate-50"
                                >

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-indigo-50 group-hover:text-indigo-600">
                                        <Settings size={18} />
                                    </div>

                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-slate-700">
                                            Preferences
                                        </p>

                                        <p className="mt-0.5 text-xs text-slate-400">
                                            Manage your preferences
                                        </p>
                                    </div>

                                    <ChevronRight
                                        size={17}
                                        className="text-slate-400"
                                    />

                                </Link>

                            </div>

                        </section>


                        {/* Delivery Address */}
                        <section className="rounded-2xl border border-slate-200 bg-white p-5">

                            <div className="flex items-start justify-between gap-4">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                        <MapPin size={18} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold text-slate-900">
                                            Default address
                                        </h3>

                                        <p className="mt-0.5 text-xs text-slate-400">
                                            Delivery location
                                        </p>
                                    </div>

                                </div>

                                <Link
                                    to="/account/addresses"
                                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                                >
                                    Edit
                                </Link>

                            </div>


                            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">

                                <p className="text-sm font-semibold text-slate-800">
                                    Home
                                </p>

                                <p className="mt-2 text-xs leading-5 text-slate-500">
                                    Your saved delivery address will appear here.
                                </p>

                            </div>

                        </section>


                        {/* Logout */}
                        <Link
                            to="/logout"
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-5 py-3.5 text-sm font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-50"
                        >
                            <LogOut size={18} />
                            Logout
                        </Link>

                    </aside>

                </div>

            </main>


            {/* ================= FOOTER ================= */}
            <footer className="border-t border-slate-200 bg-white">

                <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                        <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                                <Package size={20} />
                            </div>

                            <div>
                                <p className="font-bold">
                                    Martify
                                </p>

                                <p className="text-xs text-slate-500">
                                    Your neighborhood mart
                                </p>
                            </div>

                        </div>


                        <div className="flex flex-wrap gap-5 text-sm text-slate-500">

                            <Link
                                to="/about"
                                className="transition hover:text-indigo-600"
                            >
                                About
                            </Link>

                            <Link
                                to="/contact"
                                className="transition hover:text-indigo-600"
                            >
                                Contact
                            </Link>

                            <Link
                                to="/privacy"
                                className="transition hover:text-indigo-600"
                            >
                                Privacy
                            </Link>

                            <Link
                                to="/terms"
                                className="transition hover:text-indigo-600"
                            >
                                Terms
                            </Link>

                        </div>

                    </div>


                    <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
                        © 2026 Martify. All rights reserved.
                    </div>

                </div>

            </footer>

        </div>
    );
};

export default AccountPage ;