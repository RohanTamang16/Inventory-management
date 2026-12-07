import { useState } from "react";
import {
	ArrowLeft,
	CheckCircle2,
	ChevronDown,
	Clock3,
	MapPin,
	Package,
	ShoppingCart,
	Truck,
	User,
	XCircle,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import MyOrdersHook from "../../hooks/users/MyOrder";

const STATUS = {
	pending: {
		label: "Pending",
		style: "bg-amber-50 text-amber-600",
		icon: <Clock3 size={13} />,
	},
	confirmed: {
		label: "Confirmed",
		style: "bg-blue-50 text-blue-600",
		icon: <CheckCircle2 size={13} />,
	},
	shipped: {
		label: "Shipped",
		style: "bg-violet-50 text-violet-600",
		icon: <Truck size={13} />,
	},
	delivered: {
		label: "Delivered",
		style: "bg-emerald-50 text-emerald-600",
		icon: <CheckCircle2 size={13} />,
	},
	cancelled: {
		label: "Cancelled",
		style: "bg-red-50 text-red-600",
		icon: <XCircle size={13} />,
	},
};

const StatusBadge = ({ status }) => {
	const s = STATUS[status] || STATUS.pending;

	return (
		<span
			className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${s.style}`}
		>
			{s.icon}
			{s.label}
		</span>
	);
};

const formatDate = (value) =>
	new Date(value).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
	});

const OrdersPage = () => {
	const { totalItems } = useCart();
	const { orders, loading, error } = MyOrdersHook();

	// which order cards are expanded (all open by default would be long, so start closed)
	const [openIds, setOpenIds] = useState([]);

	const toggle = (id) =>
		setOpenIds((prev) =>
			prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
		);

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
								to="/orders"
								className="hidden text-sm font-semibold text-indigo-600 lg:block"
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
						</nav>
					</div>
				</div>
			</header>

			{/* ================= MAIN ================= */}
			<main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
				{/* Page header */}
				<div className="mb-8 flex items-end justify-between gap-4">
					<div>
						<p className="text-sm font-semibold text-indigo-600">My orders</p>

						<h2 className="mt-1 text-3xl font-bold tracking-tight">
							Order history
						</h2>

						<p className="mt-2 text-sm text-slate-500">
							{loading
								? "Loading your orders..."
								: `${orders.length} ${orders.length === 1 ? "order" : "orders"} placed`}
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

				{/* Loading */}
				{loading && (
					<div className="flex justify-center py-24">
						<div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
					</div>
				)}

				{/* Error */}
				{!loading && error && (
					<div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
						<XCircle size={45} className="mx-auto mb-4 text-red-500" />

						<h3 className="text-lg font-bold text-slate-800">
							Failed to load orders
						</h3>

						<p className="mt-2 text-sm text-red-500">{error}</p>

						<Link
							to="/homepage"
							className="mt-5 inline-flex rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
						>
							Back to shop
						</Link>
					</div>
				)}

				{/* Empty */}
				{!loading && !error && orders.length === 0 && (
					<div className="rounded-2xl border border-slate-200 bg-white py-20 text-center">
						<Package size={48} className="mx-auto text-slate-300" />

						<h3 className="mt-4 text-lg font-semibold text-slate-700">
							No orders yet
						</h3>

						<p className="mt-2 text-sm text-slate-500">
							When you place an order, it will show up here.
						</p>

						<Link
							to="/homepage"
							className="mt-6 inline-flex rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
						>
							Start shopping
						</Link>
					</div>
				)}

				{/* Orders */}
				{!loading && !error && orders.length > 0 && (
					<div className="space-y-5">
						{orders.map((order) => {
							const items = order.items || [];
							const isOpen = openIds.includes(order.id);
							const itemCount = items.reduce(
								(sum, item) => sum + Number(item.quantity),
								0,
							);

							return (
								<section
									key={order.id}
									className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
								>
									{/* Order header (click to expand) */}
									<button
										type="button"
										onClick={() => toggle(order.id)}
										aria-expanded={isOpen}
										className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-slate-50 sm:p-6"
									>
										<div className="min-w-0">
											<p className="font-bold text-slate-900">
												Order #{order.id}
											</p>

											<p className="mt-1 text-xs text-slate-400">
												Placed on {formatDate(order.created_at)} &middot;{" "}
												{itemCount} {itemCount === 1 ? "item" : "items"}
											</p>
										</div>

										<div className="flex shrink-0 items-center gap-4">
											<div className="hidden text-right sm:block">
												<p className="text-xs text-slate-400">Total</p>

												<p className="text-sm font-bold text-slate-900">
													Rs. {Number(order.total_amount).toLocaleString()}
												</p>
											</div>

											<StatusBadge status={order.status} />

											<ChevronDown
												size={18}
												className={`text-slate-400 transition-transform ${
													isOpen ? "rotate-180" : ""
												}`}
											/>
										</div>
									</button>

									{/* Preview thumbnails when closed */}
									{!isOpen && items.length > 0 && (
										<div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3 sm:px-6">
											{items.slice(0, 5).map((item) => (
												<div
													key={item.id}
													className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-slate-100"
												>
													{item.image ? (
														<img
															src={item.image}
															alt={item.name}
															className="h-full w-full object-cover"
														/>
													) : (
														<div className="flex h-full w-full items-center justify-center text-slate-300">
															<Package size={16} />
														</div>
													)}
												</div>
											))}

											{items.length > 5 && (
												<span className="text-xs font-medium text-slate-400">
													+{items.length - 5} more
												</span>
											)}

											<span className="ml-auto text-sm font-bold text-slate-900 sm:hidden">
												Rs. {Number(order.total_amount).toLocaleString()}
											</span>
										</div>
									)}

									{/* Expanded details */}
									{isOpen && (
										<div className="border-t border-slate-100">
											{/* Items */}
											<div className="divide-y divide-slate-100">
												{items.map((item) => (
													<div
														key={item.id}
														className="flex items-center gap-4 p-4 sm:px-6"
													>
														<div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
															{item.image ? (
																<img
																	src={item.image}
																	alt={item.name}
																	className="h-full w-full object-cover"
																/>
															) : (
																<div className="flex h-full w-full items-center justify-center text-slate-300">
																	<Package size={22} />
																</div>
															)}
														</div>

														<div className="min-w-0 flex-1">
															<p className="truncate text-sm font-semibold text-slate-900">
																{item.name}
															</p>

															<p className="mt-1 text-xs text-slate-400">
																Qty {item.quantity} &times; Rs.{" "}
																{Number(item.price).toLocaleString()}
															</p>
														</div>

														<p className="text-sm font-bold text-slate-900">
															Rs.{" "}
															{(
																Number(item.price) * Number(item.quantity)
															).toLocaleString()}
														</p>
													</div>
												))}
											</div>

											{/* Shipping + totals */}
											<div className="grid grid-cols-1 gap-5 border-t border-slate-100 bg-slate-50/60 p-5 sm:grid-cols-2 sm:p-6">
												<div className="flex items-start gap-3">
													<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
														<MapPin size={18} />
													</div>

													<div className="min-w-0">
														<p className="text-xs font-medium text-slate-400">
															Delivery address
														</p>

														<p className="mt-1 text-sm font-semibold text-slate-800">
															{order.shipping_name}
														</p>

														<p className="text-sm text-slate-600">
															{order.shipping_phone}
														</p>

														<p className="text-sm text-slate-600">
															{order.shipping_address}
														</p>
													</div>
												</div>

												<div className="space-y-2 text-sm">
													<div className="flex justify-between text-slate-600">
														<span>Payment</span>
														<span className="font-medium uppercase text-slate-800">
															{order.payment_method === "cod"
																? "Cash on delivery"
																: order.payment_method}
														</span>
													</div>

													<div className="flex justify-between text-slate-600">
														<span>Items</span>
														<span className="font-medium text-slate-800">
															{itemCount}
														</span>
													</div>

													<div className="flex justify-between border-t border-slate-200 pt-3">
														<span className="font-semibold text-slate-900">
															Total
														</span>
														<span className="text-lg font-bold text-slate-900">
															Rs. {Number(order.total_amount).toLocaleString()}
														</span>
													</div>
												</div>
											</div>
										</div>
									)}
								</section>
							);
						})}
					</div>
				)}
			</main>

			{/* ================= FOOTER ================= */}
			<footer className="border-t border-slate-200 bg-white">
				<div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
					<div className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
							<Package size={20} />
						</div>

						<div>
							<p className="font-bold">Martify</p>
							<p className="text-xs text-slate-500">Your neighborhood mart</p>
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

export default OrdersPage;