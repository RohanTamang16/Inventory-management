import {
	LayoutDashboard,
	Package,
	ShoppingCart,
	Tag,
	BarChart3,
	Settings,
	LogOut,
	Bell,
	Search,
	Plus,
	Boxes,
	AlertTriangle,
	CheckCircle,
	XCircle,
	Clock3,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowSellerName from "../../components/seller/ShowSellerName";
import MyProductsHook from "../../hooks/seller/MyProductsHook";
import { removalMessage } from "../../utils/timeLeft";

const StatusBadge = ({ status }) => {
	if (status === "approved") {
		return (
			<span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
				<CheckCircle size={13} />
				Approved
			</span>
		);
	}

	if (status === "rejected") {
		return (
			<span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
				<XCircle size={13} />
				Rejected
			</span>
		);
	}

	return (
		<span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-600">
			<Clock3 size={13} />
			Pending
		</span>
	);
};

const SellerProduct = () => {
	const { products, loading, error } = MyProductsHook();

	const total = products.length;
	const pending = products.filter((p) => p.status === "pending").length;
	const approved = products.filter((p) => p.status === "approved").length;
	const rejected = products.filter((p) => p.status === "rejected").length;

	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-50">
				<div className="text-center">
					<div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
					<p className="text-sm font-medium text-slate-600">
						Loading your products...
					</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-50">
				<div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
					<XCircle size={45} className="mx-auto mb-4 text-red-500" />
					<h2 className="text-lg font-bold text-slate-800">
						Failed to load products
					</h2>
					<p className="mt-2 text-sm text-red-500">{error}</p>
					<Link
						to="/seller/dashboard"
						className="mt-5 inline-flex rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
					>
						Back to Dashboard
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-50">
			{/* ================= SIDEBAR ================= */}
			<aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200 bg-white">
				<div className="flex h-20 items-center border-b border-slate-100 px-6">
					<Link to="/seller/dashboard" className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
							<Boxes size={22} />
						</div>

						<div>
							<h1 className="text-lg font-bold text-slate-800">Inventory</h1>
							<p className="text-xs text-slate-400">Seller Panel</p>
						</div>
					</Link>
				</div>

				<nav className="px-4 py-6">
					<p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Main Menu
					</p>

					<div className="space-y-1">
						<Link
							to="/seller/dashboard"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<LayoutDashboard size={19} />
							Dashboard
						</Link>

						<Link
							to="/seller/products"
							className="flex items-center gap-3 rounded-xl bg-indigo-50 px-3 py-3 text-sm font-semibold text-indigo-600"
						>
							<Package size={19} />
							Products
						</Link>

						<Link
							to="/seller/orders"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<ShoppingCart size={19} />
							Orders
						</Link>

						<Link
							to="/seller/categories"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Tag size={19} />
							Categories
						</Link>

						<Link
							to="/seller/inventory"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Boxes size={19} />
							Inventory
						</Link>

						<Link
							to="/seller/reports"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<BarChart3 size={19} />
							Reports
						</Link>
					</div>

					<p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Settings
					</p>

					<div className="space-y-1">
						<Link
							to="/seller/settings"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Settings size={19} />
							Settings
						</Link>

						<Link
							to="/seller/login"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
						>
							<LogOut size={19} />
							Logout
						</Link>
					</div>
				</nav>
			</aside>

			{/* ================= MAIN ================= */}
			<main className="ml-64 min-h-screen">
				<header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
					<div className="relative w-96">
						<Search
							size={18}
							className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
						/>

						<input
							type="text"
							placeholder="Search products..."
							className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
						/>
					</div>

					<div className="flex items-center gap-5">
						<Link
							to="/seller/notifications"
							className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
						>
							<Bell size={20} />
							<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
						</Link>

						<div className="h-8 w-px bg-slate-200"></div>

						<Link to="/seller/profile" className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
								S
							</div>

							<div>
								<ShowSellerName />
								<p className="text-xs text-slate-400">Seller Account</p>
							</div>
						</Link>
					</div>
				</header>

				<div className="p-8">
					{/* Page header */}
					<div className="mb-8 flex items-center justify-between">
						<div>
							<h1 className="text-2xl font-bold text-slate-800">Products</h1>
							<p className="mt-1 text-sm text-slate-500">
								Manage the products you have submitted
							</p>
						</div>

						<Link
							to="/seller/add-product"
							className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
						>
							<Plus size={18} />
							Add Product
						</Link>
					</div>

					{/* Rejected alert */}
					{rejected > 0 && (
						<div className="mb-8 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4">
							<AlertTriangle
								size={20}
								className="mt-0.5 shrink-0 text-red-500"
							/>
							<div>
								<p className="text-sm font-semibold text-red-700">
									{rejected} of your products {rejected === 1 ? "was" : "were"}{" "}
									rejected
								</p>
								<p className="mt-0.5 text-xs text-red-600">
									Rejected products are removed automatically. The time left is
									shown under each product below.
								</p>
							</div>
						</div>
					)}

					{/* Stats */}
					<div className="mb-8 grid grid-cols-4 gap-5">
						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Products
									</p>
									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										{total}
									</h2>
								</div>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									<Package size={22} />
								</div>
							</div>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">Approved</p>
									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										{approved}
									</h2>
								</div>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									<CheckCircle size={22} />
								</div>
							</div>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">Pending</p>
									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										{pending}
									</h2>
								</div>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
									<Clock3 size={22} />
								</div>
							</div>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">Rejected</p>
									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										{rejected}
									</h2>
								</div>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
									<XCircle size={22} />
								</div>
							</div>
						</div>
					</div>

					{/* Table */}
					<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
						<div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
							<div>
								<h2 className="text-lg font-bold text-slate-800">
									All Products
								</h2>
								<p className="mt-1 text-sm text-slate-400">
									{total} products found
								</p>
							</div>
						</div>

						<div className="overflow-x-auto">
							<table className="w-full">
								<thead className="bg-slate-50">
									<tr>
										<th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
											Product
										</th>
										<th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
											SKU
										</th>
										<th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
											Category
										</th>
										<th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
											Price
										</th>
										<th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
											Stock
										</th>
										<th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
											Status
										</th>
									</tr>
								</thead>

								<tbody>
									{products.length === 0 ? (
										<tr>
											<td colSpan="6" className="px-5 py-12 text-center">
												<Package
													size={40}
													className="mx-auto mb-3 text-slate-300"
												/>
												<p className="text-sm font-semibold text-slate-600">
													No products yet
												</p>
												<p className="mt-1 text-xs text-slate-400">
													Add your first product to see it here.
												</p>
											</td>
										</tr>
									) : (
										products.map((item) => {
											const quantity = Number(item.quantity);
											const reorderLevel = Number(item.reorder_level);
											const isRejected = item.status === "rejected";
											const isOut = quantity === 0;
											const isLow = quantity > 0 && quantity <= reorderLevel;

											return (
												<tr
													key={item.id}
													className={`border-b border-slate-100 transition ${
														isRejected
															? "bg-red-50/40 hover:bg-red-50/70"
															: "hover:bg-slate-50/70"
													}`}
												>
													<td className="px-5 py-4">
														<div className="flex items-center gap-3">
															<div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-slate-100">
																{item.image ? (
																	<img
																		src={item.image}
																		alt={item.name}
																		className="h-full w-full object-cover"
																	/>
																) : (
																	<div className="flex h-full w-full items-center justify-center text-slate-400">
																		<Package size={20} />
																	</div>
																)}
															</div>

															<div>
																<p className="text-sm font-semibold text-slate-800">
																	{item.name}
																</p>

																{isRejected ? (
																	<p className="mt-1 text-xs font-medium text-red-500">
																		Rejected. {removalMessage(item.delete_at)}
																	</p>
																) : (
																	<p className="mt-1 text-xs text-slate-400">
																		{item.unit || "N/A"}
																	</p>
																)}
															</div>
														</div>
													</td>

													<td className="px-5 py-4">
														<span className="text-sm font-medium text-slate-600">
															{item.sku || "N/A"}
														</span>
													</td>

													<td className="px-5 py-4">
														<span className="text-sm text-slate-600">
															{item.category || "N/A"}
														</span>
													</td>

													<td className="px-5 py-4">
														<span className="text-sm font-semibold text-slate-800">
															Rs. {Number(item.price).toLocaleString()}
														</span>
													</td>

													<td className="px-5 py-4">
														<span
															className={`text-sm font-semibold ${
																isOut
																	? "text-red-600"
																	: isLow
																		? "text-yellow-600"
																		: "text-slate-700"
															}`}
														>
															{quantity}
														</span>
													</td>

													<td className="px-5 py-4">
														<StatusBadge status={item.status} />
													</td>
												</tr>
											);
										})
									)}
								</tbody>
							</table>
						</div>

						{products.length > 0 && (
							<div className="border-t border-slate-100 px-6 py-4">
								<p className="text-sm text-slate-500">
									Showing{" "}
									<span className="font-semibold text-slate-700">{total}</span>{" "}
									of{" "}
									<span className="font-semibold text-slate-700">{total}</span>{" "}
									products
								</p>
							</div>
						)}
					</div>
				</div>
			</main>
		</div>
	);
};

export default SellerProduct;