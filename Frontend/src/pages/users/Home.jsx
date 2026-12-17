import { useState, useMemo, useRef, useEffect } from "react";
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
	Check,
} from "lucide-react";

import { Link } from "react-router-dom";
import ProductHook from "../../hooks/ProductHook";
import { useCart } from "../../context/CartContext";
import { searchProducts } from "../../utils/fuzzySearch";

const categories = [
	"All Products",
	"Beverage",
	"Food",
	"Grocery",
	"Household",
	"Personal Care",
];

// ---------- Filter options ----------
// price rule: min <= price < max
const PRICE_OPTIONS = [
	{ value: "all", label: "All prices", min: 0, max: Infinity },
	{ value: "under100", label: "Under Rs. 100", min: 0, max: 100 },
	{ value: "100-499", label: "Rs. 100 – 499", min: 100, max: 500 },
	{ value: "500-999", label: "Rs. 500 – 999", min: 500, max: 1000 },
	{ value: "1000+", label: "Rs. 1,000 & above", min: 1000, max: Infinity },
];

const RATING_OPTIONS = [
	{ value: 0, label: "All ratings" },
	{ value: 4, label: "4 stars & above" },
	{ value: 3, label: "3 stars & above" },
	{ value: 2, label: "2 stars & above" },
];

const SORT_OPTIONS = [
	{ value: "featured", label: "Featured" },
	{ value: "price-asc", label: "Price: Low to High" },
	{ value: "price-desc", label: "Price: High to Low" },
	{ value: "rating-desc", label: "Top rated" },
	{ value: "name-asc", label: "Name: A to Z" },
];

// One dropdown button + its menu
const FilterDropdown = ({
	id,
	label,
	activeLabel,
	isActive,
	openMenu,
	setOpenMenu,
	options,
	selected,
	onSelect,
}) => {
	const isOpen = openMenu === id;

	return (
		<div className="relative">
			<button
				type="button"
				onClick={() => setOpenMenu(isOpen ? null : id)}
				aria-haspopup="listbox"
				aria-expanded={isOpen}
				className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition ${
					isActive
						? "border-indigo-200 bg-indigo-50 font-semibold text-indigo-600"
						: "border-slate-200 text-slate-600 hover:bg-slate-50"
				}`}
			>
				{isActive ? activeLabel : label}
				<ChevronDown
					size={15}
					className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
				/>
			</button>

			{isOpen && (
				<div
					role="listbox"
					className="absolute left-0 z-40 mt-2 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-xl sm:left-auto sm:right-0"
				>
					{options.map((option) => {
						const isSelected = option.value === selected;

						return (
							<button
								key={option.value}
								type="button"
								role="option"
								aria-selected={isSelected}
								onClick={() => {
									onSelect(option.value);
									setOpenMenu(null);
								}}
								className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition hover:bg-slate-50 ${
									isSelected
										? "font-semibold text-indigo-600"
										: "text-slate-600"
								}`}
							>
								{option.label}
								{isSelected && <Check size={15} />}
							</button>
						);
					})}
				</div>
			)}
		</div>
	);
};

const Home = () => {
	// "approved" = only products the admin has approved
	const { product, loading, error } = ProductHook("approved");

	// Cart (these hooks must stay above the early returns below)
	const { totalItems, addToCart } = useCart();
	const [addingId, setAddingId] = useState(null);
	const [notice, setNotice] = useState(null);

	// Search (typo tolerant: "aple" / "appel" still finds apples)
	const [search, setSearch] = useState("");

	// Filters + sorting
	const [priceFilter, setPriceFilter] = useState("all");
	const [minRating, setMinRating] = useState(0);
	const [sortBy, setSortBy] = useState("featured");
	const [openMenu, setOpenMenu] = useState(null);
	const filtersRef = useRef(null);

	// close the open dropdown on outside click or Escape
	useEffect(() => {
		const handleClick = (e) => {
			if (filtersRef.current && !filtersRef.current.contains(e.target)) {
				setOpenMenu(null);
			}
		};
		const handleKey = (e) => {
			if (e.key === "Escape") setOpenMenu(null);
		};

		document.addEventListener("mousedown", handleClick);
		document.addEventListener("keydown", handleKey);

		return () => {
			document.removeEventListener("mousedown", handleClick);
			document.removeEventListener("keydown", handleKey);
		};
	}, []);

	// search -> price -> rating -> sort
	const visibleProducts = useMemo(() => {
		const priceRule = PRICE_OPTIONS.find((o) => o.value === priceFilter);

		const list = searchProducts(product, search).filter((item) => {
			const price = Number(item.price);
			const rating = Number(item.rating) || 0;

			return price >= priceRule.min && price < priceRule.max && rating >= minRating;
		});

		switch (sortBy) {
			case "price-asc":
				return list.sort((a, b) => Number(a.price) - Number(b.price));
			case "price-desc":
				return list.sort((a, b) => Number(b.price) - Number(a.price));
			case "rating-desc":
				return list.sort(
					(a, b) =>
						(Number(b.rating) || 0) - (Number(a.rating) || 0) ||
						(Number(b.reviews) || 0) - (Number(a.reviews) || 0),
				);
			case "name-asc":
				return list.sort((a, b) => String(a.name).localeCompare(String(b.name)));
			default:
				return list; // featured = search relevance / newest first
		}
	}, [product, search, priceFilter, minRating, sortBy]);

	const isSearching = search.trim().length > 0;
	const isFiltering = priceFilter !== "all" || minRating > 0;
	const hasCustomView = isFiltering || sortBy !== "featured";

	const resetFilters = () => {
		setPriceFilter("all");
		setMinRating(0);
		setSortBy("featured");
		setOpenMenu(null);
	};

	const handleAddToCart = async (item) => {
		setAddingId(item.id);

		const result = await addToCart(item.id, 1);

		setAddingId(null);
		setNotice(
			result.ok
				? { type: "success", text: `${item.name} added to cart` }
				: { type: "error", text: result.message },
		);

		setTimeout(() => setNotice(null), 2500);
	};

	// Loading state
	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-50">
				<h1 className="text-xl font-semibold text-slate-700">
					Loading products...
				</h1>
			</div>
		);
	}

	// Error state
	if (error) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-50">
				<h1 className="text-xl font-semibold text-red-600">Error: {error}</h1>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-50 text-slate-900">
			{/* ================= CART MESSAGE ================= */}
			{notice && (
				<div
					className={`fixed right-4 top-24 z-[60] rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-lg ${
						notice.type === "success" ? "bg-emerald-600" : "bg-red-600"
					}`}
				>
					{notice.text}
				</div>
			)}

			{/* ================= NAVBAR ================= */}
			<header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="flex h-20 items-center justify-between gap-6">
						{/* Logo */}
						<Link to="/homepage" className="flex shrink-0 items-center gap-3">
							<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
								<Package size={23} />
							</div>

							<div className="hidden sm:block">
								<h1 className="text-lg font-bold tracking-tight">Martify</h1>

								<p className="text-xs text-slate-500">Your neighborhood mart</p>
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
									value={search}
									onChange={(e) => setSearch(e.target.value)}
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

								{totalItems > 0 && (
									<span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
										{totalItems}
									</span>
								)}
							</Link>

							<Link
								to="/accountpage"
								className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
							>
								<User size={18} />

								<span className="hidden sm:block">Account</span>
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
								value={search}
								onChange={(e) => setSearch(e.target.value)}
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
								Shop fresh groceries, household essentials, beverages and more
								from your trusted local mart.
							</p>

							<div className="mt-8 flex flex-wrap gap-3">
								<Link
									to="/products"
									className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
								>
									Shop now
									<ArrowRight size={17} />
								</Link>

							</div>
						</div>

						{/* Hero Card */}
						<div className="relative hidden lg:block">
							<div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 to-violet-700 p-8 shadow-2xl">
								<div className="relative z-10">
									<p className="text-sm font-medium text-indigo-100">
										This week's special
									</p>

									<h3 className="mt-3 max-w-sm text-3xl font-bold text-white">
										Fresh groceries at better prices.
									</h3>

									<p className="mt-4 max-w-sm text-sm leading-6 text-indigo-100">
										Discover daily essentials and fresh products selected
										specially for you.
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
					{/* Fast Delivery */}
					<div className="flex items-center gap-4 py-6 sm:pr-8">
						<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
							<Truck size={21} />
						</div>

						<div>
							<p className="text-sm font-semibold">Fast delivery</p>

							<p className="mt-1 text-xs text-slate-500">
								Quick delivery to your doorstep
							</p>
						</div>
					</div>

					{/* Quality */}
					<div className="flex items-center gap-4 py-6 sm:px-8">
						<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
							<ShieldCheck size={21} />
						</div>

						<div>
							<p className="text-sm font-semibold">Quality guaranteed</p>

							<p className="mt-1 text-xs text-slate-500">
								Fresh and trusted products
							</p>
						</div>
					</div>

					{/* Convenient */}
					<div className="flex items-center gap-4 py-6 sm:pl-8">
						<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
							<Clock3 size={21} />
						</div>

						<div>
							<p className="text-sm font-semibold">Convenient shopping</p>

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
				<div
					ref={filtersRef}
					className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:flex-row sm:items-center"
				>
					<div className="flex items-center gap-2 text-sm font-medium text-slate-600">
						<SlidersHorizontal size={18} />
						Filter products
					</div>

					<div className="flex flex-wrap items-center gap-2">
						<FilterDropdown
							id="price"
							label="Price"
							activeLabel={PRICE_OPTIONS.find((o) => o.value === priceFilter).label}
							isActive={priceFilter !== "all"}
							openMenu={openMenu}
							setOpenMenu={setOpenMenu}
							options={PRICE_OPTIONS}
							selected={priceFilter}
							onSelect={setPriceFilter}
						/>

						<FilterDropdown
							id="rating"
							label="Rating"
							activeLabel={RATING_OPTIONS.find((o) => o.value === minRating).label}
							isActive={minRating > 0}
							openMenu={openMenu}
							setOpenMenu={setOpenMenu}
							options={RATING_OPTIONS}
							selected={minRating}
							onSelect={setMinRating}
						/>

						<FilterDropdown
							id="sort"
							label="Sort by"
							activeLabel={SORT_OPTIONS.find((o) => o.value === sortBy).label}
							isActive={sortBy !== "featured"}
							openMenu={openMenu}
							setOpenMenu={setOpenMenu}
							options={SORT_OPTIONS}
							selected={sortBy}
							onSelect={setSortBy}
						/>

						{hasCustomView && (
							<button
								type="button"
								onClick={resetFilters}
								className="px-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
							>
								Reset
							</button>
						)}
					</div>
				</div>

				{/* Result summary */}
				{(isSearching || isFiltering) && (
					<p className="mt-6 text-sm text-slate-500">
						{visibleProducts.length}{" "}
						{visibleProducts.length === 1 ? "result" : "results"}
						{isSearching && (
							<>
								{" "}
								for{" "}
								<span className="font-semibold text-slate-800">
									"{search.trim()}"
								</span>
							</>
						)}
						<button
							type="button"
							onClick={() => {
								setSearch("");
								resetFilters();
							}}
							className="ml-3 font-semibold text-indigo-600 hover:text-indigo-700"
						>
							Clear all
						</button>
					</p>
				)}

				{/* Product Grid */}
				<div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
					{visibleProducts.length > 0 ? (
						visibleProducts.map((item) => {
							const outOfStock = Number(item.quantity) === 0;
							const adding = addingId === item.id;

							return (
								<div
									key={item.id}
									className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/60"
								>
									{/* Product Image */}
									<div className="relative aspect-square overflow-hidden bg-slate-100">
										<img
											src={item.image}
											alt={item.name}
											className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
										/>

										{item.discount && (
											<span className="absolute left-3 top-3 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
												{item.discount}
											</span>
										)}

										{outOfStock && (
											<span className="absolute right-3 top-3 rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs font-bold text-white">
												Out of stock
											</span>
										)}

										<Link
											to={`/products/${item.id}`}
											className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-slate-700 opacity-0 shadow-lg transition group-hover:opacity-100 hover:bg-indigo-600 hover:text-white"
										>
											<ArrowRight size={17} />
										</Link>
									</div>

									{/* Product Information */}
									<div className="p-4">
										{/* Category */}
										<p className="text-xs font-medium text-indigo-600">
											{item.category}
										</p>

										{/* Product Name */}
										<Link to={`/products/${item.id}`} className="mt-1 block">
											<h3 className="line-clamp-1 text-sm font-semibold text-slate-900 transition hover:text-indigo-600">
												{item.name}
											</h3>
										</Link>

										{/* Unit */}
										<p className="mt-1 text-xs text-slate-400">{item.unit}</p>

										{/* Rating */}
										<div className="mt-3 flex items-center gap-1.5">
											<div className="flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-1 text-xs font-semibold text-emerald-700">
												<Star size={11} fill="currentColor" />

												{item.rating}
											</div>

											<span className="text-xs text-slate-400">
												({item.reviews})
											</span>
										</div>

										{/* Price */}
										<div className="mt-4 flex items-center justify-between">
											<div className="flex items-baseline gap-2">
												<span className="text-lg font-bold text-slate-900">
													Rs. {item.price}
												</span>

												{item.old_price && (
													<span className="text-xs text-slate-400 line-through">
														Rs. {item.old_price}
													</span>
												)}
											</div>
										</div>

										{/* Add Button */}
										<button
											type="button"
											onClick={() => handleAddToCart(item)}
											disabled={adding || outOfStock}
											className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-indigo-50 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-indigo-50 disabled:hover:text-indigo-600"
										>
											<Plus size={17} />
											{outOfStock
												? "Out of stock"
												: adding
													? "Adding..."
													: "Add to cart"}
										</button>
									</div>
								</div>
							);
						})
					) : (
						<div className="col-span-full py-16 text-center">
							<Package size={48} className="mx-auto text-slate-300" />

							<h3 className="mt-4 text-lg font-semibold text-slate-700">
								No products found
							</h3>

							<p className="mt-2 text-sm text-slate-500">
								{isSearching
									? `We couldn't find anything for "${search.trim()}". Try a different spelling.`
									: isFiltering
									? "No products match your filters. Try changing or clearing them."
									: "There are currently no products available."}
							</p>
						</div>
					)}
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
						{/* Footer Logo */}
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
								<Package size={20} />
							</div>

							<div>
								<p className="font-bold">Martify</p>

								<p className="text-xs text-slate-500">Your neighborhood mart</p>
							</div>
						</div>

						{/* Footer Links */}
						<div className="flex flex-wrap gap-5 text-sm text-slate-500">
							<Link to="/about" className="transition hover:text-indigo-600">
								About
							</Link>

							<Link to="/contact" className="transition hover:text-indigo-600">
								Contact
							</Link>

							<Link to="/privacy" className="transition hover:text-indigo-600">
								Privacy
							</Link>

							<Link to="/terms" className="transition hover:text-indigo-600">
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