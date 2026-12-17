import { useState, useMemo } from "react";
import {
	Search,
	ShoppingCart,
	User,
	Star,
	Plus,
	Package,
	ArrowLeft,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import ProductHook from "../../hooks/ProductHook";
import { useCart } from "../../context/CartContext";
import { searchProducts } from "../../utils/fuzzySearch";

const ProductsPage = () => {
	// "approved" = products customers can actually buy.
	// Change to "allproduct" to list every product in the table.
	const { product, loading, error } = ProductHook("approved");

	const { totalItems, addToCart } = useCart();
	const [searchParams, setSearchParams] = useSearchParams();

	const [search, setSearch] = useState("");
	const [addingId, setAddingId] = useState(null);
	const [notice, setNotice] = useState(null);

	// category comes from the URL: /products?category=Food
	const activeCategory = searchParams.get("category") || "All Products";

	// build the category list from the products that really exist
	const categories = useMemo(() => {
		const names = [...new Set(product.map((p) => p.category).filter(Boolean))];
		return ["All Products", ...names.sort()];
	}, [product]);

	const visibleProducts = useMemo(() => {
		const byCategory =
			activeCategory === "All Products"
				? product
				: product.filter((p) => p.category === activeCategory);

		return searchProducts(byCategory, search);
	}, [product, search, activeCategory]);

	const selectCategory = (category) => {
		if (category === "All Products") setSearchParams({});
		else setSearchParams({ category });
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

	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-50">
				<div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
			</div>
		);
	}

	if (error) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-50">
				<h1 className="text-xl font-semibold text-red-600">Error: {error}</h1>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-50 text-slate-900">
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
						<Link to="/homepage" className="flex shrink-0 items-center gap-3">
							<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
								<Package size={23} />
							</div>
							<div className="hidden sm:block">
								<h1 className="text-lg font-bold tracking-tight">Martify</h1>
								<p className="text-xs text-slate-500">Your neighborhood mart</p>
							</div>
						</Link>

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

			{/* ================= MAIN ================= */}
			<main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
				<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
					<div>
						<p className="text-sm font-semibold text-indigo-600">Shop</p>
						<h2 className="mt-1 text-3xl font-bold tracking-tight">
							All products
						</h2>
						<p className="mt-2 text-sm text-slate-500">
							{visibleProducts.length}{" "}
							{visibleProducts.length === 1 ? "product" : "products"}
							{activeCategory !== "All Products" && ` in ${activeCategory}`}
						</p>
					</div>

					<Link
						to="/homepage"
						className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
					>
						<ArrowLeft size={16} />
						Back to home
					</Link>
				</div>

				{/* Category tabs */}
				<div className="mt-8 overflow-x-auto">
					<div className="flex min-w-max gap-2 pb-2">
						{categories.map((category) => (
							<button
								key={category}
								type="button"
								onClick={() => selectCategory(category)}
								className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
									category === activeCategory
										? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
										: "border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
								}`}
							>
								{category}
							</button>
						))}
					</div>
				</div>

				{/* Product grid */}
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
									<div className="relative aspect-square overflow-hidden bg-slate-100">
										{item.image ? (
											<img
												src={item.image}
												alt={item.name}
												className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
											/>
										) : (
											<div className="flex h-full w-full items-center justify-center text-slate-300">
												<Package size={40} />
											</div>
										)}

										{item.discount && Number(item.discount) > 0 && (
											<span className="absolute left-3 top-3 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
												{item.discount}
											</span>
										)}

										{outOfStock && (
											<span className="absolute right-3 top-3 rounded-lg bg-slate-900/80 px-2.5 py-1 text-xs font-bold text-white">
												Out of stock
											</span>
										)}
									</div>

									<div className="p-4">
										<p className="text-xs font-medium text-indigo-600">
											{item.category}
										</p>

										<h3 className="mt-1 line-clamp-1 text-sm font-semibold text-slate-900">
											{item.name}
										</h3>

										<p className="mt-1 text-xs text-slate-400">{item.unit}</p>

										<div className="mt-3 flex items-center gap-1.5">
											<div className="flex items-center gap-1 rounded-md bg-emerald-50 px-1.5 py-1 text-xs font-semibold text-emerald-700">
												<Star size={11} fill="currentColor" />
												{item.rating ?? 0}
											</div>
											<span className="text-xs text-slate-400">
												({item.reviews ?? 0})
											</span>
										</div>

										<div className="mt-4 flex items-baseline gap-2">
											<span className="text-lg font-bold text-slate-900">
												Rs. {item.price}
											</span>
											{item.old_price && (
												<span className="text-xs text-slate-400 line-through">
													Rs. {item.old_price}
												</span>
											)}
										</div>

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
								{search.trim()
									? `Nothing matches "${search.trim()}". Try a different spelling.`
									: "There are no products in this category yet."}
							</p>
						</div>
					)}
				</div>
			</main>
		</div>
	);
};

export default ProductsPage;