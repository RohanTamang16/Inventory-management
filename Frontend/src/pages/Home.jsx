import {
    Search,
    ShoppingCart,
    User,
    MapPin,
    ChevronDown,
    SlidersHorizontal,
    Star,
    Plus,
    ArrowRight,
    Package,
    Clock3,
    ShieldCheck,
    Truck,
} from "lucide-react";

import { Link } from "react-router-dom";

const products = [
    {
        id: 1,
        name: "Fresh Organic Apples",
        category: "Fruits",
        price: 180,
        oldPrice: 220,
        unit: "1 kg",
        rating: 4.8,
        reviews: 124,
        discount: "18% OFF",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
    },
    {
        id: 2,
        name: "Premium Basmati Rice",
        category: "Groceries",
        price: 320,
        oldPrice: 380,
        unit: "5 kg",
        rating: 4.7,
        reviews: 98,
        discount: "16% OFF",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
    },
    {
        id: 3,
        name: "Fresh Whole Milk",
        category: "Dairy",
        price: 95,
        oldPrice: 110,
        unit: "1 Liter",
        rating: 4.9,
        reviews: 210,
        discount: "14% OFF",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600",
    },
    {
        id: 4,
        name: "Whole Wheat Bread",
        category: "Bakery",
        price: 75,
        oldPrice: 90,
        unit: "500 g",
        rating: 4.6,
        reviews: 76,
        discount: "17% OFF",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600",
    },
    {
        id: 5,
        name: "Fresh Bananas",
        category: "Fruits",
        price: 120,
        oldPrice: 145,
        unit: "1 dozen",
        rating: 4.7,
        reviews: 143,
        discount: "17% OFF",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600",
    },
    {
        id: 6,
        name: "Premium Coffee",
        category: "Beverages",
        price: 450,
        oldPrice: 520,
        unit: "250 g",
        rating: 4.8,
        reviews: 89,
        discount: "13% OFF",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
    },
    {
        id: 7,
        name: "Fresh Orange Juice",
        category: "Beverages",
        price: 180,
        oldPrice: 220,
        unit: "1 Liter",
        rating: 4.5,
        reviews: 64,
        discount: "18% OFF",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600",
    },
    {
        id: 8,
        name: "Farm Fresh Eggs",
        category: "Dairy",
        price: 180,
        oldPrice: 200,
        unit: "12 pieces",
        rating: 4.9,
        reviews: 187,
        discount: "10% OFF",
        image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600",
    },
];

const categories = [
    "All Products",
    "Fruits",
    "Vegetables",
    "Groceries",
    "Dairy",
    "Bakery",
    "Beverages",
    "Household",
];

const Home = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">

            {/* ================= NAVBAR ================= */}
            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="flex h-20 items-center justify-between gap-6">

                        {/* Logo */}
                        <Link
                            to="/"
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

                        {/* Search */}
                        <div className="hidden max-w-xl flex-1 md:block">
                            <div className="relative">
                                <Search
                                    size={19}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="text"
                                    placeholder="Search for products..."
                                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                                />
                            </div>
                        </div>

                        {/* Right Navigation */}
                        <div className="flex items-center gap-2 sm:gap-4">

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
                                to="/accountpage"
                                className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                            >
                                <User size={18} />
                                <span className="hidden sm:block">
                                    Account
                                </span>
                            </Link>

                        </div>
                    </div>

                    {/* Mobile Search */}
                    <div className="pb-4 md:hidden">
                        <div className="relative">
                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                placeholder="Search products..."
                                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                            />
                        </div>
                    </div>

                </div>
            </header>


            {/* ================= HERO ================= */}
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">

                    <div className="grid items-center gap-10 lg:grid-cols-2">

                        {/* Hero Text */}
                        <div>

                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600">
                                <MapPin size={16} />
                                Fresh products, delivered locally
                            </div>

                            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                                Everything you need,
                                <span className="block text-indigo-600">
                                    all in one place.
                                </span>
                            </h2>

                            <p className="mt-5 max-w-lg text-base leading-7 text-slate-500 sm:text-lg">
                                Shop fresh groceries, household essentials,
                                beverages and more from your trusted local
                                mart.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    to="/products"
                                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
                                >
                                    Shop now
                                    <ArrowRight size={17} />
                                </Link>

                                <Link
                                    to="/deals"
                                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                                >
                                    View deals
                                </Link>
                            </div>

                        </div>


                        {/* Hero Card */}
                        <div className="relative hidden lg:block">

                            <div className="overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 to-violet-700 p-8 shadow-2xl">

                                <div className="relative z-10">

                                    <p className="text-sm font-medium text-indigo-100">
                                        This week's special
                                    </p>

                                    <h3 className="mt-3 max-w-sm text-3xl font-bold text-white">
                                        Fresh groceries at better prices.
                                    </h3>

                                    <p className="mt-4 max-w-sm text-sm leading-6 text-indigo-100">
                                        Discover daily essentials and fresh
                                        products selected specially for you.
                                    </p>

                                    <Link
                                        to="/deals"
                                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
                                    >
                                        Explore offers
                                        <ArrowRight size={16} />
                                    </Link>

                                </div>

                                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
                                <div className="absolute -bottom-20 right-10 h-64 w-64 rounded-full bg-white/10" />

                            </div>

                        </div>

                    </div>
                </div>
            </section>


            {/* ================= BENEFITS ================= */}
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-200 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">

                    <div className="flex items-center gap-4 py-6 sm:pr-8">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <Truck size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold">
                                Fast delivery
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                Quick delivery to your doorstep
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 py-6 sm:px-8">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <ShieldCheck size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold">
                                Quality guaranteed
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                Fresh and trusted products
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 py-6 sm:pl-8">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <Clock3 size={21} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold">
                                Convenient shopping
                            </p>

                            <p className="mt-1 text-xs text-slate-500">
                                Shop anytime, anywhere
                            </p>
                        </div>
                    </div>

                </div>
            </section>


            {/* ================= PRODUCTS ================= */}
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* Section Header */}
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                    <div>
                        <p className="text-sm font-semibold text-indigo-600">
                            Our collection
                        </p>

                        <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                            Shop popular products
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Find everything you need for your home.
                        </p>
                    </div>

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                    >
                        View all products
                        <ArrowRight size={16} />
                    </Link>

                </div>


                {/* Category Filter */}
                <div className="mt-8 overflow-x-auto">
                    <div className="flex min-w-max gap-2 pb-2">

                        {categories.map((category, index) => (
                            <Link
                                key={category}
                                to={`/products?category=${category}`}
                                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                                    index === 0
                                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                                        : "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                                }`}
                            >
                                {category}
                            </Link>
                        ))}

                    </div>
                </div>


                {/* Filters */}
                <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center">

                    <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                        <SlidersHorizontal size={18} />
                        Filter products
                    </div>

                    <div className="flex flex-wrap gap-2">

                        <button
                            type="button"
                            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                        >
                            Price
                            <ChevronDown size={15} />
                        </button>

                        <button
                            type="button"
                            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                        >
                            Rating
                            <ChevronDown size={15} />
                        </button>

                        <button
                            type="button"
                            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50"
                        >
                            Sort by
                            <ChevronDown size={15} />
                        </button>

                    </div>
                </div>


                {/* Product Grid */}
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/60"
                        >

                            {/* Product Image */}
                            <div className="relative aspect-square overflow-hidden bg-slate-100">

                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />

                                <span className="absolute left-3 top-3 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
                                    {product.discount}
                                </span>

                                <Link
                                    to={`/products/${product.id}`}
                                    className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-slate-700 opacity-0 shadow-lg transition group-hover:opacity-100 hover:bg-indigo-600 hover:text-white"
                                >
                                    <ArrowRight size={17} />
                                </Link>

                            </div>


                            {/* Product Information */}
                            <div className="p-4">

                                <p className="text-xs font-medium text-indigo-600">
                                    {product.category}
                                </p>

                                <Link
                                    to={`/products/${product.id}`}
                                    className="mt-1 block"
                                >
                                    <h3 className="line-clamp-1 text-sm font-semibold text-slate-900 transition hover:text-indigo-600">
                                        {product.name}
                                    </h3>
                                </Link>

                                <p className="mt-1 text-xs text-slate-400">
                                    {product.unit}
                                </p>


                                {/* Rating */}
                                <div className="mt-3 flex items-center gap-1.5">

                                    <div className="flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-1 text-xs font-semibold text-emerald-700">
                                        <Star
                                            size={11}
                                            fill="currentColor"
                                        />
                                        {product.rating}
                                    </div>

                                    <span className="text-xs text-slate-400">
                                        ({product.reviews})
                                    </span>

                                </div>


                                {/* Price */}
                                <div className="mt-4 flex items-center justify-between">

                                    <div className="flex items-baseline gap-2">
                                        <span className="text-lg font-bold text-slate-900">
                                            Rs. {product.price}
                                        </span>

                                        <span className="text-xs text-slate-400 line-through">
                                            Rs. {product.oldPrice}
                                        </span>
                                    </div>

                                </div>


                                {/* Add Button */}
                                <button
                                    type="button"
                                    className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white"
                                >
                                    <Plus size={17} />
                                    Add to cart
                                </button>

                            </div>

                        </div>
                    ))}

                </div>


                {/* View More */}
                <div className="mt-10 flex justify-center">

                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                    >
                        Explore all products
                        <ArrowRight size={16} />
                    </Link>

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

export default Home;