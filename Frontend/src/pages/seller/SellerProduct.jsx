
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
	Eye,
	Pencil,
	Trash2,
	AlertTriangle,
	CheckCircle,
	XCircle,
} from "lucide-react";

import { Link } from "react-router-dom";

const SellerProduct = () => {
	return (
		<div className="min-h-screen bg-slate-50">

			{/* =====================================================
			    SIDEBAR
			===================================================== */}

			<aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200 bg-white">

				{/* Logo */}
				<div className="flex h-20 items-center border-b border-slate-100 px-6">
					<Link
						to="/seller/dashboard"
						className="flex items-center gap-3"
					>
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
							<Boxes size={22} />
						</div>

						<div>
							<h1 className="text-lg font-bold text-slate-800">
								Inventory
							</h1>

							<p className="text-xs text-slate-400">
								Seller Panel
							</p>
						</div>
					</Link>
				</div>


				{/* Navigation */}
				<nav className="px-4 py-6">

					<p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Main Menu
					</p>

					<div className="space-y-1">

						{/* Dashboard */}
						<Link
							to="/seller/dashboard"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<LayoutDashboard size={19} />
							Dashboard
						</Link>


						{/* Products */}
						<Link
							to="/seller/products"
							className="flex items-center gap-3 rounded-xl bg-indigo-50 px-3 py-3 text-sm font-semibold text-indigo-600"
						>
							<Package size={19} />
							Products
						</Link>


						{/* Orders */}
						<Link
							to="/seller/orders"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<ShoppingCart size={19} />
							Orders
						</Link>


						{/* Categories */}
						<Link
							to="/seller/categories"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Tag size={19} />
							Categories
						</Link>


						{/* Inventory */}
						<Link
							to="/seller/inventory"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Boxes size={19} />
							Inventory
						</Link>


						{/* Reports */}
						<Link
							to="/seller/reports"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<BarChart3 size={19} />
							Reports
						</Link>

					</div>


					{/* Settings */}
					<p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Settings
					</p>

					<div className="space-y-1">

						{/* Settings */}
						<Link
							to="/seller/settings"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Settings size={19} />
							Settings
						</Link>


						{/* Logout */}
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


			{/* =====================================================
			    MAIN CONTENT
			===================================================== */}

			<main className="ml-64 min-h-screen">

				{/* =================================================
				    HEADER
				================================================= */}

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

						{/* Notifications */}
						<Link
							to="/seller/notifications"
							className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100"
						>
							<Bell size={20} />

							<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
						</Link>


						<div className="h-8 w-px bg-slate-200"></div>


						{/* Seller Profile */}
						<Link
							to="/seller/profile"
							className="flex items-center gap-3"
						>

							<div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
								S
							</div>

							<div>
								<p className="text-sm font-semibold text-slate-800">
									Seller
								</p>

								<p className="text-xs text-slate-400">
									Seller Account
								</p>
							</div>

						</Link>

					</div>

				</header>


				{/* =================================================
				    PAGE
				================================================= */}

				<div className="p-8">

					{/* Page Header */}
					<div className="mb-8 flex items-center justify-between">

						<div>
							<h1 className="text-2xl font-bold text-slate-800">
								Products
							</h1>

							<p className="mt-1 text-sm text-slate-500">
								Manage your inventory products
							</p>
						</div>


						{/* Add Product */}
						<Link
							to="/seller/add-product"
							className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
						>
							<Plus size={18} />
							Add Product
						</Link>

					</div>


					{/* =================================================
					    STATISTICS
					================================================= */}

					<div className="mb-8 grid grid-cols-4 gap-5">

						{/* Total Products */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

							<div className="flex items-center justify-between">

								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Products
									</p>

									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										4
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
									<p className="text-sm font-medium text-slate-500">
										In Stock
									</p>

									<h2 className="mt-2 text-2xl font-bold text-slate-800">
										2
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
										1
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
										1
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-600">
									<XCircle size={22} />
								</div>

							</div>

						</div>

					</div>


					{/* =================================================
					    PRODUCT TABLE
					================================================= */}

					<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

						{/* Table Header */}
						<div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">

							<div>
								<h2 className="text-lg font-bold text-slate-800">
									All Products
								</h2>

								<p className="mt-1 text-sm text-slate-400">
									4 products found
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

									{/* =================================================
									    PRODUCT 1
									================================================= */}

									<tr className="border-b border-slate-100 transition hover:bg-slate-50/70">

										<td className="px-5 py-4">

											<div className="flex items-center gap-3">

												<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
													<Package size={20} />
												</div>

												<div>
													<p className="text-sm font-semibold text-slate-800">
														Wireless Mouse
													</p>

													<p className="mt-1 text-xs text-slate-400">
														N/A
													</p>
												</div>

											</div>

										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-medium text-slate-600">
												WM-1001
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm text-slate-600">
												Electronics
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-semibold text-slate-800">
												Rs. 20.99
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-semibold text-slate-700">
												100
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
												<CheckCircle size={13} />
												In Stock
											</span>
										</td>


										<td className="px-5 py-4">

											<div className="flex justify-end gap-2">

												<Link
													to="/seller/products/4"
													title="View product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
												>
													<Eye size={17} />
												</Link>


												<Link
													to="/seller/products/edit/4"
													title="Edit product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
												>
													<Pencil size={17} />
												</Link>


												<Link
													to="/seller/products/delete/4"
													title="Delete product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
												>
													<Trash2 size={17} />
												</Link>

											</div>

										</td>

									</tr>


									{/* =================================================
									    PRODUCT 2
									================================================= */}

									<tr className="border-b border-slate-100 transition hover:bg-slate-50/70">

										<td className="px-5 py-4">

											<div className="flex items-center gap-3">

												<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
													<Package size={20} />
												</div>

												<div>
													<p className="text-sm font-semibold text-slate-800">
														Wireless Keyboard
													</p>

													<p className="mt-1 text-xs text-slate-400">
														N/A
													</p>
												</div>

											</div>

										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-medium text-slate-600">
												WK-1001
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm text-slate-600">
												Electronics
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-semibold text-slate-800">
												Rs. 35.99
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-semibold text-slate-700">
												50
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
												<CheckCircle size={13} />
												In Stock
											</span>
										</td>


										<td className="px-5 py-4">

											<div className="flex justify-end gap-2">

												<Link
													to="/seller/products/5"
													title="View product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
												>
													<Eye size={17} />
												</Link>


												<Link
													to="/seller/products/edit/5"
													title="Edit product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
												>
													<Pencil size={17} />
												</Link>


												<Link
													to="/seller/products/delete/5"
													title="Delete product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
												>
													<Trash2 size={17} />
												</Link>

											</div>

										</td>

									</tr>


									{/* =================================================
									    PRODUCT 3
									================================================= */}

									<tr className="border-b border-slate-100 transition hover:bg-slate-50/70">

										<td className="px-5 py-4">

											<div className="flex items-center gap-3">

												<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
													<Package size={20} />
												</div>

												<div>
													<p className="text-sm font-semibold text-slate-800">
														USB Cable
													</p>

													<p className="mt-1 text-xs text-slate-400">
														N/A
													</p>
												</div>

											</div>

										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-medium text-slate-600">
												USB-1001
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm text-slate-600">
												Electronics
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-semibold text-slate-800">
												Rs. 12.99
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-semibold text-yellow-600">
												8
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-50 px-3 py-1.5 text-xs font-semibold text-yellow-600">
												<AlertTriangle size={13} />
												Low Stock
											</span>
										</td>


										<td className="px-5 py-4">

											<div className="flex justify-end gap-2">

												<Link
													to="/seller/products/6"
													title="View product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
												>
													<Eye size={17} />
												</Link>


												<Link
													to="/seller/products/edit/6"
													title="Edit product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
												>
													<Pencil size={17} />
												</Link>


												<Link
													to="/seller/products/delete/6"
													title="Delete product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
												>
													<Trash2 size={17} />
												</Link>

											</div>

										</td>

									</tr>


									{/* =================================================
									    PRODUCT 4
									================================================= */}

									<tr className="border-b border-slate-100 transition hover:bg-slate-50/70">

										<td className="px-5 py-4">

											<div className="flex items-center gap-3">

												<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
													<Package size={20} />
												</div>

												<div>
													<p className="text-sm font-semibold text-slate-800">
														Gaming Headset
													</p>

													<p className="mt-1 text-xs text-slate-400">
														N/A
													</p>
												</div>

											</div>

										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-medium text-slate-600">
												GH-1001
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm text-slate-600">
												Electronics
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-semibold text-slate-800">
												Rs. 49.99
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="text-sm font-semibold text-red-600">
												0
											</span>
										</td>


										<td className="px-5 py-4">
											<span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600">
												<XCircle size={13} />
												Out of Stock
											</span>
										</td>


										<td className="px-5 py-4">

											<div className="flex justify-end gap-2">

												<Link
													to="/seller/products/7"
													title="View product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
												>
													<Eye size={17} />
												</Link>


												<Link
													to="/seller/products/edit/7"
													title="Edit product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
												>
													<Pencil size={17} />
												</Link>


												<Link
													to="/seller/products/delete/7"
													title="Delete product"
													className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600"
												>
													<Trash2 size={17} />
												</Link>

											</div>

										</td>

									</tr>

								</tbody>

							</table>

						</div>


						{/* =================================================
						    PAGINATION
						================================================= */}

						<div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">

							<p className="text-sm text-slate-500">

								Showing{" "}

								<span className="font-semibold text-slate-700">
									1
								</span>

								{" "}to{" "}

								<span className="font-semibold text-slate-700">
									4
								</span>

								{" "}of{" "}

								<span className="font-semibold text-slate-700">
									4
								</span>

								{" "}products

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

					</div>

				</div>

			</main>

		</div>
	);
};

export default SellerProduct;

