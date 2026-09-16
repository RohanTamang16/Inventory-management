import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    ClipboardList,
    BarChart3,
    Settings,
    LogOut,
    Bell,
    Search,
    Store,
    Plus,
    Clock3,
    CheckCircle2,
    XCircle,
    Boxes,
    TrendingUp,
    ArrowUpRight,
    Eye,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowSellerName from "../../components/seller/ShowSellerName";


const SellerDashboard = () => {
    return (
        <div className="min-h-screen bg-slate-100 flex">

            {/* =========================================
                SIDEBAR
            ========================================= */}

            <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col">

                {/* Logo */}

                <div className="h-20 px-6 flex items-center border-b border-slate-200">

                    <Link
                        to="/seller/dashboard"
                        className="flex items-center gap-3"
                    >

                        <div className="size-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                            <Store size={21} />
                        </div>

                        <div>
                            <h1 className="text-lg font-bold text-slate-900">
                                StockFlow
                            </h1>

                            <p className="text-xs text-slate-400">
                                Seller Portal
                            </p>
                        </div>

                    </Link>

                </div>


                {/* Navigation */}

                <div className="flex-1 px-4 py-6 overflow-y-auto">

                    {/* Main Menu */}

                    <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Main Menu
                    </p>

                    <nav className="space-y-1">

                        <Link
                            to="/seller/dashboard"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-medium"
                        >
                            <LayoutDashboard size={18} />
                            Dashboard
                        </Link>

                        <Link
                            to="/seller/products"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 text-sm font-medium transition"
                        >
                            <Package size={18} />
                            My Products
                        </Link>

                        <Link
                            to="/seller/add-product"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 text-sm font-medium transition"
                        >
                            <Plus size={18} />
                            Add Product
                        </Link>

                        <Link
                            to="/seller/orders"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 text-sm font-medium transition"
                        >
                            <ShoppingCart size={18} />
                            Orders
                        </Link>

                        <Link
                            to="/seller/submissions"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 text-sm font-medium transition"
                        >
                            <ClipboardList size={18} />
                            Submissions
                        </Link>

                    </nav>


                    {/* Management */}

                    <p className="px-3 mb-3 mt-8 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Management
                    </p>

                    <nav className="space-y-1">

                        <Link
                            to="/seller/inventory"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 text-sm font-medium transition"
                        >
                            <Boxes size={18} />
                            Inventory
                        </Link>

                        <Link
                            to="/seller/reports"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 text-sm font-medium transition"
                        >
                            <BarChart3 size={18} />
                            Reports
                        </Link>

                        <Link
                            to="/seller/settings"
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 text-sm font-medium transition"
                        >
                            <Settings size={18} />
                            Settings
                        </Link>

                    </nav>

                </div>


                {/* Logout */}

                <div className="p-4 border-t border-slate-200">

                    <Link
                        to="/seller/login"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-600 text-sm font-medium transition"
                    >
                        <LogOut size={18} />
                        Logout
                    </Link>

                </div>

            </aside>


            {/* =========================================
                MAIN CONTENT
            ========================================= */}

            <main className="flex-1 min-w-0">

                {/* =====================================
                    TOP NAVBAR
                ===================================== */}

                <header className="h-20 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between">

                    {/* Search */}

                    <div className="hidden md:flex items-center w-full max-w-md">

                        <div className="relative w-full">

                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search anything..."
                                className="w-full h-11 rounded-xl bg-slate-50 border border-slate-200 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                            />

                        </div>

                    </div>


                    {/* Right */}

                    <div className="ml-auto flex items-center gap-4">

                        <Link
                            to="/seller/notifications"
                            className="relative size-10 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-100 transition"
                        >

                            <Bell size={19} />

                            <span className="absolute top-2 right-2 size-2 rounded-full bg-red-500 border-2 border-white" />

                        </Link>


                        <div className="h-8 w-px bg-slate-200" />


                        <Link
                            to="/seller/profile"
                            className="flex items-center gap-3"
                        >

                            <div className="size-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                                S
                            </div>

                            <div className="hidden sm:block">

                                <ShowSellerName />

                                <p className="text-xs text-slate-400">
                                    Seller Account
                                </p>

                            </div>

                        </Link>

                    </div>

                </header>


                {/* =====================================
                    DASHBOARD CONTENT
                ===================================== */}

                <div className="p-4 sm:p-6 lg:p-8">

                    {/* Header */}

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                        <div>

                            <p className="text-sm font-medium text-indigo-600 mb-1">
                                Seller Dashboard
                            </p>

                            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
                                Welcome back, Seller
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Manage your products, submissions, orders and inventory.
                            </p>

                        </div>


                        <Link
                            to="/seller/add-product"
                            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition"
                        >
                            <Plus size={18} />
                            Add New Product
                        </Link>

                    </div>


                    {/* =================================
                        STAT CARDS
                    ================================= */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                        {/* Products */}

                        <div className="bg-white rounded-2xl border border-slate-200 p-5">

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-sm text-slate-500">
                                        My Products
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                        24
                                    </h2>

                                </div>

                                <div className="size-11 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                                    <Package size={21} />
                                </div>

                            </div>

                            <div className="mt-4 flex items-center gap-1 text-xs">

                                <TrendingUp
                                    size={14}
                                    className="text-emerald-500"
                                />

                                <span className="font-medium text-emerald-600">
                                    8%
                                </span>

                                <span className="text-slate-400">
                                    from last month
                                </span>

                            </div>

                        </div>


                        {/* Pending */}

                        <div className="bg-white rounded-2xl border border-slate-200 p-5">

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Pending Approval
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                        5
                                    </h2>

                                </div>

                                <div className="size-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                                    <Clock3 size={21} />
                                </div>

                            </div>

                            <p className="mt-4 text-xs text-slate-400">
                                Waiting for admin review
                            </p>

                        </div>


                        {/* Approved */}

                        <div className="bg-white rounded-2xl border border-slate-200 p-5">

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Approved Products
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                        18
                                    </h2>

                                </div>

                                <div className="size-11 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                                    <CheckCircle2 size={21} />
                                </div>

                            </div>

                            <p className="mt-4 text-xs text-slate-400">
                                Currently active
                            </p>

                        </div>


                        {/* Orders */}

                        <div className="bg-white rounded-2xl border border-slate-200 p-5">

                            <div className="flex items-start justify-between">

                                <div>

                                    <p className="text-sm text-slate-500">
                                        Total Orders
                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                        126
                                    </h2>

                                </div>

                                <div className="size-11 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600">
                                    <ShoppingCart size={21} />
                                </div>

                            </div>

                            <div className="mt-4 flex items-center gap-1 text-xs">

                                <TrendingUp
                                    size={14}
                                    className="text-emerald-500"
                                />

                                <span className="font-medium text-emerald-600">
                                    12%
                                </span>

                                <span className="text-slate-400">
                                    from last month
                                </span>

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        SUBMISSION STATUS + QUICK ACTIONS
                    ================================= */}

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

                        {/* Submission Overview */}

                        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200">

                            <div className="p-6 border-b border-slate-200 flex items-center justify-between">

                                <div>

                                    <h2 className="text-lg font-bold text-slate-900">
                                        Product Submission Status
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Track the products submitted for admin approval.
                                    </p>

                                </div>

                                <Link
                                    to="/seller/submissions"
                                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                                >
                                    View all
                                </Link>

                            </div>


                            <div className="p-6 space-y-5">

                                {/* Pending */}

                                <div>

                                    <div className="flex items-center justify-between mb-2">

                                        <div className="flex items-center gap-2">

                                            <Clock3
                                                size={17}
                                                className="text-amber-500"
                                            />

                                            <span className="text-sm font-medium text-slate-700">
                                                Pending Review
                                            </span>

                                        </div>

                                        <span className="text-sm font-bold text-slate-900">
                                            5
                                        </span>

                                    </div>

                                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">

                                        <div className="h-full w-[21%] rounded-full bg-amber-400" />

                                    </div>

                                </div>


                                {/* Approved */}

                                <div>

                                    <div className="flex items-center justify-between mb-2">

                                        <div className="flex items-center gap-2">

                                            <CheckCircle2
                                                size={17}
                                                className="text-emerald-500"
                                            />

                                            <span className="text-sm font-medium text-slate-700">
                                                Approved
                                            </span>

                                        </div>

                                        <span className="text-sm font-bold text-slate-900">
                                            18
                                        </span>

                                    </div>

                                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">

                                        <div className="h-full w-[75%] rounded-full bg-emerald-500" />

                                    </div>

                                </div>


                                {/* Rejected */}

                                <div>

                                    <div className="flex items-center justify-between mb-2">

                                        <div className="flex items-center gap-2">

                                            <XCircle
                                                size={17}
                                                className="text-red-500"
                                            />

                                            <span className="text-sm font-medium text-slate-700">
                                                Rejected
                                            </span>

                                        </div>

                                        <span className="text-sm font-bold text-slate-900">
                                            1
                                        </span>

                                    </div>

                                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">

                                        <div className="h-full w-[5%] rounded-full bg-red-500" />

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* Quick Actions */}

                        <div className="bg-white rounded-2xl border border-slate-200">

                            <div className="p-6 border-b border-slate-200">

                                <h2 className="text-lg font-bold text-slate-900">
                                    Quick Actions
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Manage your seller account.
                                </p>

                            </div>


                            <div className="p-4 space-y-2">

                                <Link
                                    to="/seller/add-product"
                                    className="flex items-center justify-between p-4 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition"
                                >

                                    <div className="flex items-center gap-3">

                                        <div className="size-9 rounded-lg bg-white flex items-center justify-center">
                                            <Plus size={18} />
                                        </div>

                                        <span className="text-sm font-semibold">
                                            Add Product
                                        </span>

                                    </div>

                                    <ArrowUpRight size={17} />

                                </Link>


                                <Link
                                    to="/seller/products"
                                    className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition"
                                >

                                    <div className="flex items-center gap-3">

                                        <div className="size-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                                            <Package size={18} />
                                        </div>

                                        <span className="text-sm font-semibold text-slate-700">
                                            My Products
                                        </span>

                                    </div>

                                    <ArrowUpRight
                                        size={17}
                                        className="text-slate-400"
                                    />

                                </Link>


                                <Link
                                    to="/seller/orders"
                                    className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition"
                                >

                                    <div className="flex items-center gap-3">

                                        <div className="size-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600">
                                            <ShoppingCart size={18} />
                                        </div>

                                        <span className="text-sm font-semibold text-slate-700">
                                            View Orders
                                        </span>

                                    </div>

                                    <ArrowUpRight
                                        size={17}
                                        className="text-slate-400"
                                    />

                                </Link>

                            </div>

                        </div>

                    </div>


                    {/* =================================
                        RECENT SUBMISSIONS
                    ================================= */}

                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">

                        <div className="p-6 border-b border-slate-200 flex items-center justify-between">

                            <div>

                                <h2 className="text-lg font-bold text-slate-900">
                                    Recent Product Submissions
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Recently submitted products and their approval status.
                                </p>

                            </div>

                            <Link
                                to="/seller/submissions"
                                className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
                            >
                                View all
                            </Link>

                        </div>


                        <div className="overflow-x-auto">

                            <table className="w-full min-w-200">

                                <thead>

                                    <tr className="bg-slate-50 border-b border-slate-200">

                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Product
                                        </th>

                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Category
                                        </th>

                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Submitted
                                        </th>

                                        <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Status
                                        </th>

                                        <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody className="divide-y divide-slate-100">

                                    {/* Product 1 */}

                                    <tr className="hover:bg-slate-50 transition">

                                        <td className="px-6 py-4">

                                            <div className="flex items-center gap-3">

                                                <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                                    <Package size={19} />
                                                </div>

                                                <div>

                                                    <p className="text-sm font-semibold text-slate-900">
                                                        Wireless Headphones
                                                    </p>

                                                    <p className="text-xs text-slate-400">
                                                        SKU: WH-001
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            Electronics
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-500">
                                            Sep 16, 2026
                                        </td>

                                        <td className="px-6 py-4">

                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">

                                                <Clock3 size={13} />

                                                Pending

                                            </span>

                                        </td>

                                        <td className="px-6 py-4 text-right">

                                            <Link
                                                to="/seller/submissions/1"
                                                className="inline-flex items-center justify-center size-9 rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                            >
                                                <Eye size={17} />
                                            </Link>

                                        </td>

                                    </tr>


                                    {/* Product 2 */}

                                    <tr className="hover:bg-slate-50 transition">

                                        <td className="px-6 py-4">

                                            <div className="flex items-center gap-3">

                                                <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                                    <Package size={19} />
                                                </div>

                                                <div>

                                                    <p className="text-sm font-semibold text-slate-900">
                                                        Smart Watch
                                                    </p>

                                                    <p className="text-xs text-slate-400">
                                                        SKU: SW-024
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            Electronics
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-500">
                                            Sep 15, 2026
                                        </td>

                                        <td className="px-6 py-4">

                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">

                                                <CheckCircle2 size={13} />

                                                Approved

                                            </span>

                                        </td>

                                        <td className="px-6 py-4 text-right">

                                            <Link
                                                to="/seller/submissions/2"
                                                className="inline-flex items-center justify-center size-9 rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                            >
                                                <Eye size={17} />
                                            </Link>

                                        </td>

                                    </tr>


                                    {/* Product 3 */}

                                    <tr className="hover:bg-slate-50 transition">

                                        <td className="px-6 py-4">

                                            <div className="flex items-center gap-3">

                                                <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                                    <Package size={19} />
                                                </div>

                                                <div>

                                                    <p className="text-sm font-semibold text-slate-900">
                                                        Gaming Mouse
                                                    </p>

                                                    <p className="text-xs text-slate-400">
                                                        SKU: GM-103
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            Accessories
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-500">
                                            Sep 14, 2026
                                        </td>

                                        <td className="px-6 py-4">

                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">

                                                <XCircle size={13} />

                                                Rejected

                                            </span>

                                        </td>

                                        <td className="px-6 py-4 text-right">

                                            <Link
                                                to="/seller/submissions/3"
                                                className="inline-flex items-center justify-center size-9 rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                            >
                                                <Eye size={17} />
                                            </Link>

                                        </td>

                                    </tr>


                                    {/* Product 4 */}

                                    <tr className="hover:bg-slate-50 transition">

                                        <td className="px-6 py-4">

                                            <div className="flex items-center gap-3">

                                                <div className="size-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                                                    <Package size={19} />
                                                </div>

                                                <div>

                                                    <p className="text-sm font-semibold text-slate-900">
                                                        USB-C Charger
                                                    </p>

                                                    <p className="text-xs text-slate-400">
                                                        SKU: UC-056
                                                    </p>

                                                </div>

                                            </div>

                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-600">
                                            Accessories
                                        </td>

                                        <td className="px-6 py-4 text-sm text-slate-500">
                                            Sep 13, 2026
                                        </td>

                                        <td className="px-6 py-4">

                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">

                                                <CheckCircle2 size={13} />

                                                Approved

                                            </span>

                                        </td>

                                        <td className="px-6 py-4 text-right">

                                            <Link
                                                to="/seller/submissions/4"
                                                className="inline-flex items-center justify-center size-9 rounded-lg text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                            >
                                                <Eye size={17} />
                                            </Link>

                                        </td>

                                    </tr>

                                </tbody>

                            </table>

                        </div>

                    </div>

                </div>

            </main>

        </div>
    );
};

export default SellerDashboard;