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
	ArrowUpRight,
	Boxes,
	AlertTriangle,
	ClipboardCheck,
	Plus,
	XCircle,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowAdminName from "../../components/admin/ShowAdminName";
import AdminDashboardHook from "../../hooks/admin/AdminDashboardHook";

const statusStyle = {
	pending: "bg-yellow-50 text-yellow-600",
	confirmed: "bg-blue-50 text-blue-600",
	shipped: "bg-violet-50 text-violet-600",
	delivered: "bg-emerald-50 text-emerald-600",
	cancelled: "bg-red-50 text-red-600",
};

const AdminDashboard = () => {
	const { stats, recent_orders, stock_alerts, loading, error } =
		AdminDashboardHook();

	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-100">
				<div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
			</div>
		);
	}

	if (error || !stats) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-100">
				<div className="rounded-2xl border border-red-100 bg-white p-8 text-center shadow-sm">
					<XCircle size={45} className="mx-auto mb-4 text-red-500" />
					<h2 className="text-lg font-bold text-slate-800">
						Failed to load dashboard
					</h2>
					<p className="mt-2 text-sm text-red-500">{error}</p>
					<Link
						to="/admin/login"
						className="mt-5 inline-flex rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
					>
						Back to login
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-100 text-slate-900">
			{/* ================= SIDEBAR ================= */}
			<aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-slate-200 bg-white lg:block">
				<div className="flex h-20 items-center gap-3 border-b border-slate-200 px-6">
					<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
						<Package size={21} />
					</div>

					<div>
						<h1 className="text-lg font-bold">Martify</h1>
						<p className="text-xs text-slate-500">Admin Panel</p>
					</div>
				</div>

				<nav className="px-4 py-6">
					<p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Main Menu
					</p>

					<div className="space-y-1">
						<Link
							to="/admin/dashboard"
							className="flex items-center gap-3 rounded-xl bg-indigo-50 px-3 py-3 text-sm font-semibold text-indigo-600"
						>
							<LayoutDashboard size={19} />
							Dashboard
						</Link>

						<Link
							to="/admin/products"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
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
							to="/admin/categories"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Tag size={19} />
							Categories
						</Link>
					</div>

					<p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Management
					</p>

					<div className="space-y-1">
						<a
	                        href="http://localhost:8501/"
	
	                        rel="noopener noreferrer"
	                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
>
	                       <Boxes size={19} />
	                        Inventory
                        </a>

						<Link
							to="/admin/reports"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<BarChart3 size={19} />
							Reports
						</Link>

						<Link
							to="/admin/settings"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Settings size={19} />
							Settings
						</Link>
					</div>
				</nav>

				<div className="absolute bottom-0 left-0 w-full border-t border-slate-200 p-4">
					<Link
						to="/login"
						className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
					>
						<LogOut size={19} />
						Logout
					</Link>
				</div>
			</aside>

			{/* ================= MAIN CONTENT ================= */}
			<div className="lg:pl-64">
				<header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
					<div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
						<div className="relative hidden max-w-md flex-1 md:block">
							<Search
								size={18}
								className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
							/>

							<input
								type="text"
								placeholder="Search anything..."
								className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
							/>
						</div>

						<div className="ml-auto flex items-center gap-3">
							<Link
								to="/admin/notifications"
								className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600"
							>
								<Bell size={20} />

								{stats.pending_products > 0 && (
									<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
								)}
							</Link>

							<Link
								to="/admin/profile"
								className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-slate-50"
							>
								<div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
									A
								</div>

								<div className="hidden text-left sm:block">
									<ShowAdminName />
									<p className="text-xs text-slate-400">Administrator</p>
								</div>
							</Link>
						</div>
					</div>
				</header>

				<main className="p-4 sm:p-6 lg:p-8">
					<div className="mb-8">
						<p className="text-sm font-medium text-indigo-600">Overview</p>

						<h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
							Dashboard
						</h1>

						<p className="mt-2 text-sm text-slate-500">
							Welcome back! Here's what's happening with your store.
						</p>
					</div>

					{/* ================= PENDING APPROVAL BANNER ================= */}
					{stats.pending_products > 0 && (
						<Link
							to="/admin/products"
							className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-4 transition hover:bg-amber-100/70"
						>
							<div className="flex items-center gap-3">
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-amber-600">
									<ClipboardCheck size={20} />
								</div>

								<div>
									<p className="text-sm font-semibold text-amber-800">
										{stats.pending_products}{" "}
										{stats.pending_products === 1 ? "product is" : "products are"}{" "}
										waiting for your approval
									</p>
									<p className="text-xs text-amber-700">
										Sellers cannot sell them until you review them.
									</p>
								</div>
							</div>

							<ArrowUpRight size={18} className="shrink-0 text-amber-700" />
						</Link>
					)}

					{/* ================= STAT CARDS ================= */}
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Products
									</p>
									<h2 className="mt-2 text-3xl font-bold">
										{stats.total_products}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									<Package size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs text-slate-400">
								{stats.pending_products} pending approval
							</p>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Orders
									</p>
									<h2 className="mt-2 text-3xl font-bold">
										{stats.total_orders}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
									<ShoppingCart size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs font-medium text-emerald-600">
								+{stats.orders_this_month} this month
							</p>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Customers
									</p>
									<h2 className="mt-2 text-3xl font-bold">
										{stats.total_customers}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
									<Users size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs font-medium text-emerald-600">
								+{stats.customers_this_month} new this month
							</p>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Revenue
									</p>
									<h2 className="mt-2 text-3xl font-bold">
										Rs. {Math.round(stats.revenue).toLocaleString()}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									<BarChart3 size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs font-medium text-emerald-600">
								Rs. {Math.round(stats.revenue_this_month).toLocaleString()} this
								month
							</p>
						</div>
					</div>

					{/* ================= LOWER SECTION ================= */}
					<div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
						{/* Recent Orders */}
						<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:col-span-2">
							<div className="flex items-center justify-between border-b border-slate-200 p-5">
								<div>
									<h2 className="font-bold">Recent Orders</h2>
									<p className="mt-1 text-xs text-slate-400">
										Latest customer orders
									</p>
								</div>

								<Link
									to="/admin/orders"
									className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
								>
									View all
								</Link>
							</div>

							{recent_orders.length === 0 ? (
								<div className="px-5 py-14 text-center">
									<ShoppingCart size={38} className="mx-auto text-slate-300" />
									<p className="mt-3 text-sm font-semibold text-slate-600">
										No orders yet
									</p>
									<p className="mt-1 text-xs text-slate-400">
										Orders placed by customers will appear here.
									</p>
								</div>
							) : (
								<div className="overflow-x-auto">
									<table className="w-full min-w-[560px]">
										<thead>
											<tr className="border-b border-slate-100 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
												<th className="px-5 py-4">Order</th>
												<th className="px-5 py-4">Customer</th>
												<th className="px-5 py-4">Amount</th>
												<th className="px-5 py-4">Status</th>
											</tr>
										</thead>

										<tbody>
											{recent_orders.map((order) => (
												<tr
													key={order.id}
													className="border-b border-slate-100 last:border-0"
												>
													<td className="px-5 py-4 text-sm font-semibold">
														#{order.id}
													</td>

													<td className="px-5 py-4 text-sm text-slate-600">
														{order.customer_name}
													</td>

													<td className="px-5 py-4 text-sm font-semibold">
														Rs. {Number(order.total_amount).toLocaleString()}
													</td>

													<td className="px-5 py-4">
														<span
															className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
																statusStyle[order.status] ||
																"bg-slate-50 text-slate-600"
															}`}
														>
															{order.status}
														</span>
													</td>
												</tr>
											))}
										</tbody>
									</table>
								</div>
							)}
						</div>

						{/* Stock Alerts */}
						<div className="rounded-2xl border border-slate-200 bg-white">
							<div className="flex items-center justify-between border-b border-slate-200 p-5">
								<div>
									<h2 className="font-bold">Stock Alerts</h2>
									<p className="mt-1 text-xs text-slate-400">
										Products needing attention
									</p>
								</div>

								<Link
									to="/admin/products"
									className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
								>
									View all
								</Link>
							</div>

							{stock_alerts.length === 0 ? (
								<div className="px-5 py-14 text-center">
									<Boxes size={38} className="mx-auto text-slate-300" />
									<p className="mt-3 text-sm font-semibold text-slate-600">
										Stock looks good
									</p>
									<p className="mt-1 text-xs text-slate-400">
										No product is running low.
									</p>
								</div>
							) : (
								<div className="space-y-4 p-5">
									{stock_alerts.map((item) => {
										const out = Number(item.quantity) === 0;

										return (
											<div key={item.id} className="flex items-center gap-4">
												<div
													className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
														out
															? "bg-red-50 text-red-500"
															: "bg-yellow-50 text-yellow-600"
													}`}
												>
													<AlertTriangle size={19} />
												</div>

												<div className="min-w-0 flex-1">
													<p className="truncate text-sm font-semibold">
														{item.name}
													</p>

													<p
														className={`mt-1 text-xs ${
															out ? "text-red-500" : "text-yellow-600"
														}`}
													>
														{out
															? "Out of stock"
															: `Only ${item.quantity} ${
																	Number(item.quantity) === 1 ? "unit" : "units"
																} left`}
													</p>
												</div>
											</div>
										);
									})}
								</div>
							)}
						</div>
					</div>

					{/* ================= QUICK ACTIONS ================= */}
					<div className="mt-8">
						<h2 className="mb-4 text-lg font-bold">Quick Actions</h2>

						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
							<Link
								to="/admin/products"
								className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
							>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
									<ClipboardCheck size={20} />
								</div>

								<div>
									<p className="text-sm font-semibold">Review Products</p>
									<p className="mt-1 text-xs text-slate-400">
										Approve or reject
									</p>
								</div>
							</Link>

							<Link
								to="/admin/orders"
								className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
							>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">
									<ShoppingCart size={20} />
								</div>

								<div>
									<p className="text-sm font-semibold">Manage Orders</p>
									<p className="mt-1 text-xs text-slate-400">
										Update order status
									</p>
								</div>
							</Link>

							<Link
								to="/admin/addcategory"
								className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
							>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
									<Plus size={20} />
								</div>

								<div>
									<p className="text-sm font-semibold">Add Category</p>
									<p className="mt-1 text-xs text-slate-400">
										Create a new category
									</p>
								</div>
							</Link>

							<Link
								to="/admin/categories"
								className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
							>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
									<Tag size={20} />
								</div>

								<div>
									<p className="text-sm font-semibold">Categories</p>
									<p className="mt-1 text-xs text-slate-400">
										Manage categories
									</p>
								</div>
							</Link>
						</div>
					</div>
				</main>
			</div>
		</div>
	);
};

export default AdminDashboard;