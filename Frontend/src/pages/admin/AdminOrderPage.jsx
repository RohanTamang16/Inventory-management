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
	Eye,
	ChevronDown,
	Filter,
	Clock3,
	CheckCircle2,
	Truck,
	XCircle,
	DollarSign,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowAdminName from "../../components/admin/ShowAdminName";

const AdminOrderPage = () => {
	const orders = [
		{
			id: "#ORD-1024",
			customer: "Rohan Lama",
			email: "rohan@example.com",
			date: "Sep 14, 2026",
			items: 3,
			amount: "Rs. 2,450",
			payment: "Paid",
			status: "Delivered",
		},
		{
			id: "#ORD-1023",
			customer: "Sita Sharma",
			email: "sita@example.com",
			date: "Sep 14, 2026",
			items: 2,
			amount: "Rs. 1,820",
			payment: "Paid",
			status: "Processing",
		},
		{
			id: "#ORD-1022",
			customer: "Amit Rai",
			email: "amit@example.com",
			date: "Sep 13, 2026",
			items: 5,
			amount: "Rs. 3,200",
			payment: "Pending",
			status: "Pending",
		},
		{
			id: "#ORD-1021",
			customer: "Priya KC",
			email: "priya@example.com",
			date: "Sep 13, 2026",
			items: 1,
			amount: "Rs. 980",
			payment: "Paid",
			status: "Cancelled",
		},
		{
			id: "#ORD-1020",
			customer: "Bibek Gurung",
			email: "bibek@example.com",
			date: "Sep 12, 2026",
			items: 4,
			amount: "Rs. 4,150",
			payment: "Paid",
			status: "Shipped",
		},
		{
			id: "#ORD-1019",
			customer: "Anisha Karki",
			email: "anisha@example.com",
			date: "Sep 12, 2026",
			items: 2,
			amount: "Rs. 1,540",
			payment: "Paid",
			status: "Delivered",
		},
		{
			id: "#ORD-1018",
			customer: "Suman Rai",
			email: "suman@example.com",
			date: "Sep 11, 2026",
			items: 6,
			amount: "Rs. 5,600",
			payment: "Paid",
			status: "Processing",
		},
		{
			id: "#ORD-1017",
			customer: "Nisha Tamang",
			email: "nisha@example.com",
			date: "Sep 11, 2026",
			items: 3,
			amount: "Rs. 2,100",
			payment: "Pending",
			status: "Pending",
		},
	];

	const getStatusStyle = (status) => {
		switch (status) {
			case "Delivered":
				return "bg-emerald-50 text-emerald-600";

			case "Processing":
				return "bg-blue-50 text-blue-600";

			case "Shipped":
				return "bg-violet-50 text-violet-600";

			case "Pending":
				return "bg-yellow-50 text-yellow-600";

			case "Cancelled":
				return "bg-red-50 text-red-600";

			default:
				return "bg-slate-50 text-slate-600";
		}
	};

	const getStatusIcon = (status) => {
		switch (status) {
			case "Delivered":
				return <CheckCircle2 size={14} />;

			case "Processing":
				return <Clock3 size={14} />;

			case "Shipped":
				return <Truck size={14} />;

			case "Pending":
				return <Clock3 size={14} />;

			case "Cancelled":
				return <XCircle size={14} />;

			default:
				return null;
		}
	};

	const getPaymentStyle = (payment) => {
		switch (payment) {
			case "Paid":
				return "text-emerald-600";

			case "Pending":
				return "text-yellow-600";

			case "Failed":
				return "text-red-600";

			default:
				return "text-slate-500";
		}
	};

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
					{/* Main Menu */}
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
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Package size={19} />
							Products
						</Link>

						{/* Active Orders */}
						<Link
							to="/admin/orders"
							className="flex items-center gap-3 rounded-xl bg-indigo-50 px-3 py-3 text-sm font-semibold text-indigo-600"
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

					{/* Management */}
					<p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Management
					</p>

					<div className="space-y-1">
						<Link
							to="/admin/inventory"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Package size={19} />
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

				{/* ================= ORDERS CONTENT ================= */}
				<main className="p-4 sm:p-6 lg:p-8">
					{/* Page Header */}
					<div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
						<div>
							<p className="text-sm font-medium text-indigo-600">Management</p>

							<h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
								Orders
							</h1>

							<p className="mt-2 text-sm text-slate-500">
								Manage and track all customer orders.
							</p>
						</div>
					</div>

					{/* ================= ORDER STATS ================= */}
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
						{/* Total Orders */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Orders
									</p>

									<h2 className="mt-2 text-3xl font-bold">1,284</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									<ShoppingCart size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs font-medium text-emerald-600">
								+8.4% from last month
							</p>
						</div>

						{/* Pending */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Pending Orders
									</p>

									<h2 className="mt-2 text-3xl font-bold">86</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
									<Clock3 size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs font-medium text-yellow-600">
								Requires attention
							</p>
						</div>

						{/* Delivered */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Delivered
									</p>

									<h2 className="mt-2 text-3xl font-bold">982</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									<CheckCircle2 size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs font-medium text-emerald-600">
								76.5% of total orders
							</p>
						</div>

						{/* Revenue */}
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Order Revenue
									</p>

									<h2 className="mt-2 text-3xl font-bold">Rs. 458K</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									<DollarSign size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs font-medium text-emerald-600">
								+12.5% from last month
							</p>
						</div>
					</div>

					{/* ================= ORDERS TABLE ================= */}
					<div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
						{/* Table Header */}
						<div className="border-b border-slate-200 p-5 sm:p-6">
							<div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
								<div>
									<h2 className="font-bold">All Orders</h2>

									<p className="mt-1 text-xs text-slate-400">
										View and manage customer orders
									</p>
								</div>

								<div className="flex flex-col gap-3 sm:flex-row">
									{/* Search */}
									<div className="relative">
										<Search
											size={17}
											className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
										/>

										<input
											type="text"
											placeholder="Search orders..."
											className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 sm:w-64"
										/>
									</div>

									{/* Filter */}
									<button
										type="button"
										className="flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
									>
										<Filter size={16} />
										Filter
										<ChevronDown size={15} />
									</button>
								</div>
							</div>
						</div>

						{/* Table */}
						<div className="overflow-x-auto">
							<table className="w-full min-w-262.5">
								<thead>
									<tr className="border-b border-slate-100 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
										<th className="px-5 py-4">Order</th>

										<th className="px-5 py-4">Customer</th>

										<th className="px-5 py-4">Date</th>

										<th className="px-5 py-4">Items</th>

										<th className="px-5 py-4">Amount</th>

										<th className="px-5 py-4">Payment</th>

										<th className="px-5 py-4">Status</th>

										<th className="px-5 py-4 text-right">Action</th>
									</tr>
								</thead>

								<tbody>
									{orders.map((order) => (
										<tr
											key={order.id}
											className="border-b border-slate-100 transition last:border-0 hover:bg-slate-50"
										>
											{/* Order */}
											<td className="px-5 py-5">
												<p className="text-sm font-semibold">{order.id}</p>
											</td>

											{/* Customer */}
											<td className="px-5 py-5">
												<div className="flex items-center gap-3">
													<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
														{order.customer
															.split(" ")
															.map((word) => word[0])
															.join("")}
													</div>

													<div>
														<p className="text-sm font-semibold">
															{order.customer}
														</p>

														<p className="mt-0.5 text-xs text-slate-400">
															{order.email}
														</p>
													</div>
												</div>
											</td>

											{/* Date */}
											<td className="px-5 py-5">
												<p className="text-sm text-slate-600">{order.date}</p>
											</td>

											{/* Items */}
											<td className="px-5 py-5">
												<p className="text-sm text-slate-600">
													{order.items} items
												</p>
											</td>

											{/* Amount */}
											<td className="px-5 py-5">
												<p className="text-sm font-semibold">{order.amount}</p>
											</td>

											{/* Payment */}
											<td className="px-5 py-5">
												<span
													className={`text-sm font-medium ${getPaymentStyle(
														order.payment,
													)}`}
												>
													{order.payment}
												</span>
											</td>

											{/* Status */}
											<td className="px-5 py-5">
												<span
													className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(
														order.status,
													)}`}
												>
													{getStatusIcon(order.status)}
													{order.status}
												</span>
											</td>

											{/* Action */}
											<td className="px-5 py-5 text-right">
												<Link
													to={`/admin/orders/${order.id.replace("#ORD-", "")}`}
													className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
													title="View order"
												>
													<Eye size={17} />
												</Link>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>

						{/* Pagination */}
						<div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
							<p className="text-sm text-slate-500">
								Showing <span className="font-semibold text-slate-700">1</span>{" "}
								to <span className="font-semibold text-slate-700">8</span> of{" "}
								<span className="font-semibold text-slate-700">1,284</span>{" "}
								orders
							</p>

							<div className="flex items-center gap-1.5">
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
									2
								</button>

								<button
									type="button"
									className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
								>
									3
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
				</main>
			</div>
		</div>
	);
};

export default AdminOrderPage;
