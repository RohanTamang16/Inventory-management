import { useState } from "react";
import {
	ArrowLeft,
	Minus,
	Package,
	Plus,
	ShoppingCart,
	Trash2,
	User,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const CartPage = () => {
	const {
		items,
		totalItems,
		subtotal,
		loading,
		updateQuantity,
		removeItem,
		clearCart,
	} = useCart();

	const [busyId, setBusyId] = useState(null); // product being changed
	const [message, setMessage] = useState("");

	const handleUpdate = async (productId, quantity) => {
		setBusyId(productId);
		setMessage("");

		const result = await updateQuantity(productId, quantity);
		if (!result.ok) setMessage(result.message);

		setBusyId(null);
	};

	const handleRemove = async (productId) => {
		setBusyId(productId);
		setMessage("");

		const result = await removeItem(productId);
		if (!result.ok) setMessage(result.message);

		setBusyId(null);
	};

	const handleClear = async () => {
		if (!window.confirm("Remove all items from your cart?")) return;

		setMessage("");
		const result = await clearCart();
		if (!result.ok) setMessage(result.message);
	};

	return (
		<div className="min-h-screen bg-slate-50 text-slate-900">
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

						<nav className="flex items-center gap-2 sm:gap-4">
							<Link
								to="/homepage"
								className="hidden text-sm font-medium text-slate-600 transition hover:text-indigo-600 sm:block"
							>
								Shop
							</Link>

							<Link
								to="/cart"
								className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"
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
						</nav>
					</div>
				</div>
			</header>

			{/* ================= MAIN ================= */}
			<main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
				<div className="mb-8 flex items-end justify-between gap-4">
					<div>
						<p className="text-sm font-semibold text-indigo-600">My cart</p>

						<h2 className="mt-1 text-3xl font-bold tracking-tight">
							Shopping cart
						</h2>

						<p className="mt-2 text-sm text-slate-500">
							{totalItems} {totalItems === 1 ? "item" : "items"} in your cart
						</p>
					</div>

					<Link
						to="/homepage"
						className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
					>
						<ArrowLeft size={16} />
						Continue shopping
					</Link>
				</div>

				{message && (
					<div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
						{message}
					</div>
				)}

				{loading ? (
					<div className="flex justify-center py-24">
						<div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
					</div>
				) : items.length === 0 ? (
					/* ---------- Empty cart ---------- */
					<div className="rounded-2xl border border-slate-200 bg-white py-20 text-center">
						<ShoppingCart size={48} className="mx-auto text-slate-300" />

						<h3 className="mt-4 text-lg font-semibold text-slate-700">
							Your cart is empty
						</h3>

						<p className="mt-2 text-sm text-slate-500">
							Add some products to see them here.
						</p>

						<Link
							to="/homepage"
							className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
						>
							Start shopping
						</Link>
					</div>
				) : (
					<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
						{/* ---------- Items ---------- */}
						<section className="space-y-4 lg:col-span-2">
							{items.map((item) => {
								const busy = busyId === item.product_id;
								const atMax = item.quantity >= item.stock;

								return (
									<div
										key={item.id}
										className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
									>
										{/* Image */}
										<div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
											{item.image ? (
												<img
													src={item.image}
													alt={item.name}
													className="h-full w-full object-cover"
												/>
											) : (
												<div className="flex h-full w-full items-center justify-center text-slate-300">
													<Package size={28} />
												</div>
											)}
										</div>

										{/* Info */}
										<div className="flex min-w-0 flex-1 flex-col justify-between">
											<div className="flex items-start justify-between gap-3">
												<div className="min-w-0">
													<h3 className="truncate text-sm font-semibold text-slate-900">
														{item.name}
													</h3>

													<p className="mt-1 text-xs text-slate-400">
														{item.unit || "Per item"}
													</p>

													<p className="mt-1 text-sm font-semibold text-slate-700">
														Rs. {item.price.toLocaleString()}
													</p>
												</div>

												<button
													type="button"
													title="Remove item"
													disabled={busy}
													onClick={() => handleRemove(item.product_id)}
													className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
												>
													<Trash2 size={17} />
												</button>
											</div>

											<div className="mt-3 flex items-center justify-between gap-3">
												{/* Quantity stepper */}
												<div>
													<div className="inline-flex items-center rounded-xl border border-slate-200">
														<button
															type="button"
															disabled={busy || item.quantity <= 1}
															onClick={() =>
																handleUpdate(item.product_id, item.quantity - 1)
															}
															className="flex h-9 w-9 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
														>
															<Minus size={15} />
														</button>

														<span className="w-10 text-center text-sm font-semibold">
															{item.quantity}
														</span>

														<button
															type="button"
															disabled={busy || atMax}
															onClick={() =>
																handleUpdate(item.product_id, item.quantity + 1)
															}
															className="flex h-9 w-9 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
														>
															<Plus size={15} />
														</button>
													</div>

													{atMax && (
														<p className="mt-1 text-[11px] text-amber-600">
															Only {item.stock} in stock
														</p>
													)}
												</div>

												{/* Line total */}
												<p className="text-base font-bold text-slate-900">
													Rs. {(item.price * item.quantity).toLocaleString()}
												</p>
											</div>
										</div>
									</div>
								);
							})}

							<button
								type="button"
								onClick={handleClear}
								className="text-sm font-medium text-red-500 transition hover:text-red-600"
							>
								Clear cart
							</button>
						</section>

						{/* ---------- Summary ---------- */}
						<aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-28">
							<h3 className="text-lg font-bold text-slate-900">Order summary</h3>

							<div className="mt-5 space-y-3 text-sm">
								<div className="flex justify-between text-slate-600">
									<span>Items</span>
									<span>{totalItems}</span>
								</div>

								<div className="flex justify-between text-slate-600">
									<span>Subtotal</span>
									<span>Rs. {subtotal.toLocaleString()}</span>
								</div>

								<div className="flex justify-between text-slate-600">
									<span>Delivery</span>
									<span>Calculated at checkout</span>
								</div>
							</div>

							<div className="mt-5 flex justify-between border-t border-slate-200 pt-5">
								<span className="font-semibold text-slate-900">Total</span>
								<span className="text-lg font-bold text-slate-900">
									Rs. {subtotal.toLocaleString()}
								</span>
							</div>

							<button
								type="button"
								disabled
								title="Checkout is not built yet"
								className="mt-6 h-12 w-full cursor-not-allowed rounded-xl bg-indigo-600 text-sm font-semibold text-white opacity-60"
							>
								Checkout (coming soon)
							</button>
						</aside>
					</div>
				)}
			</main>
		</div>
	);
};

export default CartPage;