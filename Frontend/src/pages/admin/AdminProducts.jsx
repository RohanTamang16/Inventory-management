import {
	LayoutDashboard,
	Package,
	ShoppingCart,
	Users,
	Tag,
	BarChart3,
	Settings,
	LogOut,
	Bell,
	Search,
	Plus,
	Boxes,
	Eye,
	Pencil,
	Trash2,
	AlertTriangle,
	CheckCircle,
	XCircle,
} from "lucide-react";

import ProductHook from "../../hooks/ProductHook";
import { Link } from "react-router-dom";
import ShowAdminName from "../../components/admin/ShowAdminName";

const AdminProducts = () => {
	const { product, loading, error } = ProductHook();

	// -----------------------------------
	// PRODUCT STATISTICS
	// -----------------------------------

	const totalProducts = product.length;

	const outOfStock = product.filter(
		(item) => Number(item.quantity) === 0,
	).length;

	const lowStock = product.filter(
		(item) =>
			Number(item.quantity) > 0 &&
			Number(item.quantity) <= Number(item.reorder_level),
	).length;

	const inStock = product.filter(
		(item) => Number(item.quantity) > Number(item.reorder_level),
	).length;

	// -----------------------------------
	// LOADING
	// -----------------------------------

	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-50">
				<div className="text-center">
					<div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>

					<p className="text-sm font-medium text-slate-600">
						Loading products...
					</p>
				</div>
			</div>
		);
	}

	// -----------------------------------
	// ERROR
	// -----------------------------------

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
						to="/admin/dashboard"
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
			{/* ========================================= */}
			{/* SIDEBAR */}
			{/* ========================================= */}

			<aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200 bg-white">
				{/* Logo */}

				<div className="flex h-20 items-center border-b border-slate-100 px-6">
					<Link to="/admin/dashboard" className="flex items-center gap-3">
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
							<Boxes size={22} />
						</div>

						<div>
							<h1 className="text-lg font-bold text-slate-800">Inventory</h1>

							<p className="text-xs text-slate-400">Admin Panel</p>
						</div>
					</Link>
				</div>

				{/* Navigation */}

				<nav className="px-4 py-6">
					<p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Main Menu
					</p>

					<div className="space-y-1">
						<Link
							to="/admin/dashboard"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<LayoutDashboard size={19} />
							Dashboard
						</Link>

						<Link
							to="/admin/products"
							className="flex items-center gap-3 rounded-xl bg-indigo-50 px-3 py-3 text-sm font-semibold text-indigo-600"
						>
							<Package size={19} />
							Products
						</Link>

						<Link
							to="/admin/orders"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<ShoppingCart size={19} />
							Orders
						</Link>

						<Link
							to="/admin/customers"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Users size={19} />
							Customers
						</Link>

						<Link
							to="/admin/categories"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Tag size={19} />
							Categories
						</Link>

						<Link
							to="/admin/inventory"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Boxes size={19} />
							Inventory
						</Link>

						<Link
							to="/admin/reports"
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
							to="/admin/settings"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Settings size={19} />
							Settings
						</Link>

						<Link
							to="/login"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
						>
							<LogOut size={19} />
							Logout
						</Link>
					</div>
				</nav>
			</aside>

			{/* ========================================= */}
			{/* MAIN CONTENT */}
			{/* ========================================= */}

			<main className="ml-64 min-h-screen">
				{/* ========================================= */}
				{/* HEADER */}
				{/* ========================================= */}

				<header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
					{/* Search */}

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

					{/* Right Header */}

					<div className="flex items-center gap-5">
						<Link
							to="/admin/notifications"
							className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
						>
							<Bell size={20} />

							<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
						</Link>

						<div className="h-8 w-px bg-slate-200"></div>

						<Link to="/admin/profile" className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
								A
							</div>

							<div>
								<ShowAdminName />

								<p className="text-xs text-slate-400">Administrator</p>
							</div>
						</Link>
					</div>
				</header>

				{/* ========================================= */}
				{/* PAGE */}
				{/* ========================================= */}

				<div className="p-8">
					{/* PAGE HEADER */}

					<div className="mb-8 flex items-center justify-between">
						<div>
							<h1 className="text-2xl font-bold text-slate-800">Products</h1>

							<p className="mt-1 text-sm text-slate-500">
								Manage your inventory products
							</p>
						</div>

						<Link
							to="/admin/products/add"
							className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
						>
							<Plus size={18} />
							Add Product
						</Link>
					</div>

					{/* ========================================= */}
					{/* STATISTICS */}
					{/* ========================================= */}

					<div className="mb-8 grid grid-cols-4 gap-5">
						{/* Total */}

						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Products
									</p>

									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										{totalProducts}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									<Package size={22} />
								</div>
							</div>
						</div>

						{/* In Stock */}

						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">In Stock</p>

									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										{inStock}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									<CheckCircle size={22} />
								</div>
							</div>
						</div>

						{/* Low Stock */}

						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Low Stock
									</p>

									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										{lowStock}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
									<AlertTriangle size={22} />
								</div>
							</div>
						</div>

						{/* Out Of Stock */}

						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Out of Stock
									</p>

									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										{outOfStock}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
									<XCircle size={22} />
								</div>
							</div>
						</div>
					</div>

					{/* ========================================= */}
					{/* PRODUCT TABLE */}
					{/* ========================================= */}

					<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
						{/* Table Header */}

						<div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
							<div>
								<h2 className="text-lg font-bold text-slate-800">
									All Products
								</h2>

								<p className="mt-1 text-sm text-slate-400">
									{totalProducts} products found
								</p>
							</div>

							<div className="flex items-center gap-3">
								<button
									type="button"
									className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
								>
									Filter
								</button>

								<button
									type="button"
									className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
								>
									Export
								</button>
							</div>
						</div>

						{/* Table */}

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

										<th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-400">
											Actions
										</th>
									</tr>
								</thead>

								<tbody>
									{product.length === 0 ? (
										<tr>
											<td colSpan="7" className="px-5 py-12 text-center">
												<Package
													size={40}
													className="mx-auto mb-3 text-slate-300"
												/>

												<p className="text-sm font-semibold text-slate-600">
													No products found
												</p>

												<p className="mt-1 text-xs text-slate-400">
													Add a product to see it here.
												</p>
											</td>
										</tr>
									) : (
										product.map((item) => {
											const quantity = Number(item.quantity);

											const reorderLevel = Number(item.reorder_level);

											const isOutOfStock = quantity === 0;

											const isLowStock =
												quantity > 0 && quantity <= reorderLevel;

											return (
												<tr
													key={item.id}
													className="border-b border-slate-100 transition hover:bg-slate-50/70"
												>
													{/* Product */}

													<td className="px-5 py-4">
														<div className="flex items-center gap-3">
															<div className="h-12 w-12 overflow-hidden rounded-xl bg-slate-100">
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

																<p className="mt-1 text-xs text-slate-400">
																	{item.unit || "N/A"}
																</p>
															</div>
														</div>
													</td>

													{/* SKU */}

													<td className="px-5 py-4">
														<span className="text-sm font-medium text-slate-600">
															{item.sku || "N/A"}
														</span>
													</td>

													{/* Category */}

													<td className="px-5 py-4">
														<span className="text-sm text-slate-600">
															{item.category_name || item.category_id || "N/A"}
														</span>
													</td>

													{/* Price */}

													<td className="px-5 py-4">
														<span className="text-sm font-semibold text-slate-800">
															Rs. {Number(item.price).toLocaleString()}
														</span>
													</td>

													{/* Stock */}

													<td className="px-5 py-4">
														<span
															className={`text-sm font-semibold ${
																isOutOfStock
																	? "text-red-600"
																	: isLowStock
																		? "text-yellow-600"
																		: "text-slate-700"
															}`}
														>
															{quantity}
														</span>
													</td>

													{/* Status */}

													<td className="px-5 py-4">
														{isOutOfStock ? (
															<span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
																<XCircle size={13} />
																Out of Stock
															</span>
														) : isLowStock ? (
															<span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-50 px-3 py-1.5 text-xs font-semibold text-yellow-600">
																<AlertTriangle size={13} />
																Low Stock
															</span>
														) : (
															<span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
																<CheckCircle size={13} />
																In Stock
															</span>
														)}
													</td>

													{/* Actions */}

													<td className="px-5 py-4">
														<div className="flex justify-end gap-2">
															<Link
																to={`/admin/products/${item.id}`}
																title="View product"
																className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
															>
																<Eye size={17} />
															</Link>

															<Link
																to={`/admin/products/edit/${item.id}`}
																title="Edit product"
																className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
															>
																<Pencil size={17} />
															</Link>

															<Link
																to={`/admin/products/delete/${item.id}`}
																title="Delete product"
																className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
															>
																<Trash2 size={17} />
															</Link>
														</div>
													</td>
												</tr>
											);
										})
									)}
								</tbody>
							</table>
						</div>

						{/* ========================================= */}
						{/* PAGINATION */}
						{/* ========================================= */}

						{product.length > 0 && (
							<div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
								<p className="text-sm text-slate-500">
									Showing{" "}
									<span className="font-semibold text-slate-700">1</span> to{" "}
									<span className="font-semibold text-slate-700">
										{product.length}
									</span>{" "}
									of{" "}
									<span className="font-semibold text-slate-700">
										{product.length}
									</span>{" "}
									products
								</p>

								<div className="flex items-center gap-2">
									<button
										type="button"
										className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-400"
									>
										Previous
									</button>

									<button
										type="button"
										className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white"
									>
										1
									</button>

									<button
										type="button"
										className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
									>
										Next
									</button>
								</div>
							</div>
						)}
					</div>
				</div>
			</main>
		</div>
	);
};

export default AdminProducts;
