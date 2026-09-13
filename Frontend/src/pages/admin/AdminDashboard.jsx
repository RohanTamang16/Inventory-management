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
	ArrowUpRight,
	ArrowDownRight,
	Boxes,
	AlertTriangle,
	Truck,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowAdminName from "../../components/admin/ShowAdminName";

const AdminDashboard = () => {
	return (
		<div className="min-h-screen bg-slate-100 text-slate-900">
			{/* ================= SIDEBAR ================= */}
			<aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-slate-200 bg-white lg:block">
				{/* Logo */}
				<div className="flex h-20 items-center gap-3 border-b border-slate-200 px-6">
					<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
						<Package size={21} />
					</div>

					<div>
						<h1 className="text-lg font-bold">Martify</h1>

						<p className="text-xs text-slate-500">Admin Panel</p>
					</div>
				</div>

				{/* Navigation */}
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
					</div>

					<p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Management
					</p>

					<div className="space-y-1">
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

						<Link
							to="/admin/settings"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Settings size={19} />
							Settings
						</Link>
					</div>
				</nav>

				{/* Logout */}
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
				{/* ================= TOP NAVBAR ================= */}
				<header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
					<div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
						{/* Search */}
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

						{/* Right Side */}
						<div className="ml-auto flex items-center gap-3">
							{/* Notification */}
							<Link
								to="/admin/notifications"
								className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-indigo-600"
							>
								<Bell size={20} />

								<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
							</Link>

							{/* Admin */}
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

				{/* ================= DASHBOARD CONTENT ================= */}
				<main className="p-4 sm:p-6 lg:p-8">
					{/* Header */}
					<div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
						<div>
							<p className="text-sm font-medium text-indigo-600">Overview</p>

							<h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
								Dashboard
							</h1>

							<p className="mt-2 text-sm text-slate-500">
								Welcome back! Here's what's happening with your store.
							</p>
						</div>

						<Link
							to="/admin/products/add"
							className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
						>
							<Plus size={18} />
							Add Product
						</Link>
					</div>

					{/* ================= STAT CARDS ================= */}
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
						{/* Products */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Products
									</p>

									<h2 className="mt-2 text-3xl font-bold">248</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									<Package size={21} />
								</div>
							</div>

							<div className="mt-4 flex items-center gap-1 text-xs font-medium text-emerald-600">
								<ArrowUpRight size={14} />
								12% from last month
							</div>
						</div>

						{/* Orders */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Orders
									</p>

									<h2 className="mt-2 text-3xl font-bold">1,284</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
									<ShoppingCart size={21} />
								</div>
							</div>

							<div className="mt-4 flex items-center gap-1 text-xs font-medium text-emerald-600">
								<ArrowUpRight size={14} />
								8.4% from last month
							</div>
						</div>

						{/* Customers */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Customers
									</p>

									<h2 className="mt-2 text-3xl font-bold">856</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
									<Users size={21} />
								</div>
							</div>

							<div className="mt-4 flex items-center gap-1 text-xs font-medium text-emerald-600">
								<ArrowUpRight size={14} />
								5.2% from last month
							</div>
						</div>

						{/* Revenue */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Revenue
									</p>

									<h2 className="mt-2 text-3xl font-bold">Rs. 458K</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									<BarChart3 size={21} />
								</div>
							</div>

							<div className="mt-4 flex items-center gap-1 text-xs font-medium text-red-500">
								<ArrowDownRight size={14} />
								2.1% from last month
							</div>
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

							<div className="overflow-x-auto">
								<table className="w-full min-w-162.5">
									<thead>
										<tr className="border-b border-slate-100 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
											<th className="px-5 py-4">Order</th>

											<th className="px-5 py-4">Customer</th>

											<th className="px-5 py-4">Amount</th>

											<th className="px-5 py-4">Status</th>
										</tr>
									</thead>

									<tbody>
										<tr className="border-b border-slate-100">
											<td className="px-5 py-4 text-sm font-semibold">
												#ORD-1024
											</td>

											<td className="px-5 py-4 text-sm text-slate-600">
												Rohan Lama
											</td>

											<td className="px-5 py-4 text-sm font-semibold">
												Rs. 2,450
											</td>

											<td className="px-5 py-4">
												<span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
													Delivered
												</span>
											</td>
										</tr>

										<tr className="border-b border-slate-100">
											<td className="px-5 py-4 text-sm font-semibold">
												#ORD-1023
											</td>

											<td className="px-5 py-4 text-sm text-slate-600">
												Sita Sharma
											</td>

											<td className="px-5 py-4 text-sm font-semibold">
												Rs. 1,820
											</td>

											<td className="px-5 py-4">
												<span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
													Processing
												</span>
											</td>
										</tr>

										<tr className="border-b border-slate-100">
											<td className="px-5 py-4 text-sm font-semibold">
												#ORD-1022
											</td>

											<td className="px-5 py-4 text-sm text-slate-600">
												Amit Rai
											</td>

											<td className="px-5 py-4 text-sm font-semibold">
												Rs. 3,200
											</td>

											<td className="px-5 py-4">
												<span className="rounded-full bg-yellow-50 px-3 py-1 text-xs font-semibold text-yellow-600">
													Pending
												</span>
											</td>
										</tr>

										<tr>
											<td className="px-5 py-4 text-sm font-semibold">
												#ORD-1021
											</td>

											<td className="px-5 py-4 text-sm text-slate-600">
												Priya KC
											</td>

											<td className="px-5 py-4 text-sm font-semibold">
												Rs. 980
											</td>

											<td className="px-5 py-4">
												<span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
													Cancelled
												</span>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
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
									to="/admin/inventory"
									className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
								>
									View all
								</Link>
							</div>

							<div className="p-5">
								{/* Alert 1 */}
								<div className="flex items-center gap-4 border-b border-slate-100 pb-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
										<AlertTriangle size={19} />
									</div>

									<div className="min-w-0 flex-1">
										<p className="truncate text-sm font-semibold">
											Fresh Organic Apples
										</p>

										<p className="mt-1 text-xs text-red-500">
											Only 5 units left
										</p>
									</div>
								</div>

								{/* Alert 2 */}
								<div className="flex items-center gap-4 border-b border-slate-100 py-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
										<AlertTriangle size={19} />
									</div>

									<div className="min-w-0 flex-1">
										<p className="truncate text-sm font-semibold">
											Premium Basmati Rice
										</p>

										<p className="mt-1 text-xs text-yellow-600">
											Only 8 units left
										</p>
									</div>
								</div>

								{/* Alert 3 */}
								<div className="flex items-center gap-4 pt-4">
									<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
										<AlertTriangle size={19} />
									</div>

									<div className="min-w-0 flex-1">
										<p className="truncate text-sm font-semibold">
											Fresh Whole Milk
										</p>

										<p className="mt-1 text-xs text-orange-500">
											Only 10 units left
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* ================= QUICK ACTIONS ================= */}
					<div className="mt-8">
						<h2 className="mb-4 text-lg font-bold">Quick Actions</h2>

						<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
							<Link
								to="/admin/products/add"
								className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
							>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
									<Plus size={20} />
								</div>

								<div>
									<p className="text-sm font-semibold">Add Product</p>

									<p className="mt-1 text-xs text-slate-400">
										Add a new product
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
										View customer orders
									</p>
								</div>
							</Link>

							<Link
								to="/admin/inventory"
								className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
							>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
									<Truck size={20} />
								</div>

								<div>
									<p className="text-sm font-semibold">Inventory</p>

									<p className="mt-1 text-xs text-slate-400">
										Manage stock levels
									</p>
								</div>
							</Link>

							<Link
								to="/admin/reports"
								className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
							>
								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
									<BarChart3 size={20} />
								</div>

								<div>
									<p className="text-sm font-semibold">Reports</p>

									<p className="mt-1 text-xs text-slate-400">
										View store reports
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
