import { useState } from "react";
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
	X,
	MapPin,
	Clock3,
	CheckCircle2,
	Truck,
	XCircle,
	DollarSign,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowAdminName from "../../components/admin/ShowAdminName";
import AdminOrdersHook from "../../hooks/admin/AdminOrdersHook";

const STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

const statusStyle = {
	pending: "bg-yellow-50 text-yellow-600",
	confirmed: "bg-blue-50 text-blue-600",
	shipped: "bg-violet-50 text-violet-600",
	delivered: "bg-emerald-50 text-emerald-600",
	cancelled: "bg-red-50 text-red-600",
};

const statusIcon = {
	pending: <Clock3 size={14} />,
	confirmed: <CheckCircle2 size={14} />,
	shipped: <Truck size={14} />,
	delivered: <CheckCircle2 size={14} />,
	cancelled: <XCircle size={14} />,
};

const StatusBadge = ({ status }) => (
	<span
		className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
			statusStyle[status] || "bg-slate-50 text-slate-600"
		}`}
	>
		{statusIcon[status]}
		{status}
	</span>
);

const formatDate = (value) =>
	new Date(value).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "short",
		year: "numeric",
	});

const initials = (name = "") =>
	name
		.trim()
		.split(/\s+/)
		.map((word) => word[0])
		.join("")
		.slice(0, 2)
		.toUpperCase() || "?";

const itemCount = (order) =>
	(order.items || []).reduce((sum, i) => sum + Number(i.quantity), 0);

const AdminOrderPage = () => {
	const { orders, loading, error, updateStatus } = AdminOrdersHook();

	const [search, setSearch] = useState("");
	const [statusFilter, setStatusFilter] = useState("all");
	const [viewing, setViewing] = useState(null); // order shown in the modal
	const [savingId, setSavingId] = useState(null);
	const [message, setMessage] = useState("");

	// ---------- Stats ----------
	const totalOrders = orders.length;
	const pendingOrders = orders.filter((o) => o.status === "pending").length;
	const deliveredOrders = orders.filter((o) => o.status === "delivered").length;
	const revenue = orders
		.filter((o) => o.status !== "cancelled")
		.reduce((sum, o) => sum + Number(o.total_amount), 0);

	// ---------- Search + filter ----------
	const term = search.trim().toLowerCase().replace("#", "");

	const visibleOrders = orders.filter((o) => {
		if (statusFilter !== "all" && o.status !== statusFilter) return false;
		if (!term) return true;

		return (
			String(o.id).includes(term) ||
			o.customer_name?.toLowerCase().includes(term) ||
			o.customer_email?.toLowerCase().includes(term)
		);
	});

	// ---------- Change status ----------
	const handleStatusChange = async (order, status) => {
		if (status === order.status) return;

		if (
			status === "cancelled" &&
			!window.confirm(
				`Cancel order #${order.id}? The items will be put back into stock.`,
			)
		)
			return;

		setSavingId(order.id);
		setMessage("");

		const result = await updateStatus(order.id, status);
		if (!result.ok) setMessage(result.message);

		// keep the modal in sync if it is open
		setViewing((current) =>
			current && current.id === order.id && result.ok
				? { ...current, status }
				: current,
		);

		setSavingId(null);
	};

	// A finished order can no longer be changed
	const isLocked = (order) =>
		order.status === "cancelled" || order.status === "delivered";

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

					<p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
						Management
					</p>

					<div className="space-y-1">
						<a
							href="https://www.google.com"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-indigo-600"
						>
							<Package size={19} />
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
								<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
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
						<p className="text-sm font-medium text-indigo-600">Management</p>

						<h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
							Orders
						</h1>

						<p className="mt-2 text-sm text-slate-500">
							Manage and track all customer orders.
						</p>
					</div>

					{message && (
						<div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
							{message}
						</div>
					)}

					{/* ================= STATS ================= */}
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Total Orders
									</p>
									<h2 className="mt-2 text-3xl font-bold">{totalOrders}</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									<ShoppingCart size={21} />
								</div>
							</div>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Pending Orders
									</p>
									<h2 className="mt-2 text-3xl font-bold">{pendingOrders}</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
									<Clock3 size={21} />
								</div>
							</div>

							{pendingOrders > 0 && (
								<p className="mt-4 text-xs font-medium text-yellow-600">
									Requires attention
								</p>
							)}
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Delivered
									</p>
									<h2 className="mt-2 text-3xl font-bold">
										{deliveredOrders}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									<CheckCircle2 size={21} />
								</div>
							</div>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-start justify-between">
								<div>
									<p className="text-sm font-medium text-slate-500">
										Order Revenue
									</p>
									<h2 className="mt-2 text-3xl font-bold">
										Rs. {revenue.toLocaleString()}
									</h2>
								</div>

								<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									<DollarSign size={21} />
								</div>
							</div>

							<p className="mt-4 text-xs text-slate-400">
								Cancelled orders not counted
							</p>
						</div>
					</div>

					{/* ================= TABLE ================= */}
					<div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
						<div className="border-b border-slate-200 p-5 sm:p-6">
							<div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
								<div>
									<h2 className="font-bold">All Orders</h2>
									<p className="mt-1 text-xs text-slate-400">
										{visibleOrders.length} of {totalOrders} orders shown
									</p>
								</div>

								<div className="flex flex-col gap-3 sm:flex-row">
									<div className="relative">
										<Search
											size={17}
											className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
										/>

										<input
											type="text"
											value={search}
											onChange={(e) => setSearch(e.target.value)}
											placeholder="Search order, name or email..."
											className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 sm:w-72"
										/>
									</div>

									<select
										value={statusFilter}
										onChange={(e) => setStatusFilter(e.target.value)}
										className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium capitalize text-slate-600 outline-none focus:border-indigo-500"
									>
										<option value="all">All statuses</option>
										{STATUSES.map((s) => (
											<option key={s} value={s}>
												{s}
											</option>
										))}
									</select>
								</div>
							</div>
						</div>

						{loading ? (
							<div className="flex justify-center py-20">
								<div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
							</div>
						) : error ? (
							<div className="py-16 text-center">
								<XCircle size={40} className="mx-auto mb-3 text-red-500" />
								<p className="text-sm font-semibold text-slate-700">
									Failed to load orders
								</p>
								<p className="mt-1 text-xs text-red-500">{error}</p>
							</div>
						) : visibleOrders.length === 0 ? (
							<div className="py-16 text-center">
								<ShoppingCart size={40} className="mx-auto mb-3 text-slate-300" />
								<p className="text-sm font-semibold text-slate-600">
									{orders.length === 0
										? "No orders yet"
										: "No orders match your search"}
								</p>
								<p className="mt-1 text-xs text-slate-400">
									{orders.length === 0
										? "Orders placed by customers will appear here."
										: "Try a different search or status."}
								</p>
							</div>
						) : (
							<div className="overflow-x-auto">
								<table className="w-full min-w-[1000px]">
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
										{visibleOrders.map((order) => (
											<tr
												key={order.id}
												className="border-b border-slate-100 transition last:border-0 hover:bg-slate-50"
											>
												<td className="px-5 py-5">
													<p className="text-sm font-semibold">#{order.id}</p>
												</td>

												<td className="px-5 py-5">
													<div className="flex items-center gap-3">
														<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-600">
															{initials(order.customer_name)}
														</div>

														<div>
															<p className="text-sm font-semibold">
																{order.customer_name}
															</p>
															<p className="mt-0.5 text-xs text-slate-400">
																{order.customer_email}
															</p>
														</div>
													</div>
												</td>

												<td className="px-5 py-5">
													<p className="text-sm text-slate-600">
														{formatDate(order.created_at)}
													</p>
												</td>

												<td className="px-5 py-5">
													<p className="text-sm text-slate-600">
														{itemCount(order)} items
													</p>
												</td>

												<td className="px-5 py-5">
													<p className="text-sm font-semibold">
														Rs. {Number(order.total_amount).toLocaleString()}
													</p>
												</td>

												<td className="px-5 py-5">
													<span className="text-sm font-medium uppercase text-slate-500">
														{order.payment_method}
													</span>
												</td>

												<td className="px-5 py-5">
													<select
														value={order.status}
														disabled={isLocked(order) || savingId === order.id}
														onChange={(e) =>
															handleStatusChange(order, e.target.value)
														}
														className={`rounded-full border-0 px-3 py-1.5 text-xs font-semibold capitalize outline-none disabled:cursor-not-allowed ${
															statusStyle[order.status]
														}`}
													>
														{STATUSES.map((s) => (
															<option key={s} value={s}>
																{s}
															</option>
														))}
													</select>
												</td>

												<td className="px-5 py-5 text-right">
													<button
														type="button"
														title="View order"
														onClick={() => setViewing(order)}
														className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
													>
														<Eye size={17} />
													</button>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						)}
					</div>
				</main>
			</div>

			{/* ================= ORDER DETAILS MODAL ================= */}
			{viewing && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 py-6">
					<div className="flex max-h-full w-full max-w-lg flex-col rounded-2xl bg-white shadow-xl">
						<div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
							<div>
								<h2 className="text-lg font-bold text-slate-800">
									Order #{viewing.id}
								</h2>
								<p className="text-xs text-slate-400">
									{formatDate(viewing.created_at)}
								</p>
							</div>

							<div className="flex items-center gap-3">
								<StatusBadge status={viewing.status} />

								<button
									type="button"
									onClick={() => setViewing(null)}
									className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50"
								>
									<X size={18} />
								</button>
							</div>
						</div>

						<div className="overflow-y-auto">
							{/* Customer + address */}
							<div className="flex items-start gap-3 border-b border-slate-100 px-6 py-5">
								<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									<MapPin size={18} />
								</div>

								<div className="min-w-0 text-sm">
									<p className="font-semibold text-slate-800">
										{viewing.shipping_name}
									</p>
									<p className="text-slate-600">{viewing.shipping_phone}</p>
									<p className="text-slate-600">{viewing.shipping_address}</p>
									<p className="mt-2 text-xs text-slate-400">
										Account: {viewing.customer_name} ({viewing.customer_email})
									</p>
								</div>
							</div>

							{/* Items */}
							<div className="divide-y divide-slate-100">
								{(viewing.items || []).map((item) => (
									<div key={item.id} className="flex items-center gap-4 px-6 py-4">
										<div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
											{item.image ? (
												<img
													src={item.image}
													alt={item.name}
													className="h-full w-full object-cover"
												/>
											) : (
												<div className="flex h-full w-full items-center justify-center text-slate-300">
													<Package size={20} />
												</div>
											)}
										</div>

										<div className="min-w-0 flex-1">
											<p className="truncate text-sm font-semibold text-slate-800">
												{item.name}
											</p>
											<p className="mt-1 text-xs text-slate-400">
												Qty {item.quantity} &times; Rs.{" "}
												{Number(item.price).toLocaleString()}
											</p>
										</div>

										<p className="text-sm font-bold text-slate-800">
											Rs.{" "}
											{(Number(item.price) * Number(item.quantity)).toLocaleString()}
										</p>
									</div>
								))}
							</div>
						</div>

						<div className="flex items-center justify-between border-t border-slate-100 px-6 py-4">
							<span className="text-sm font-semibold text-slate-700">Total</span>
							<span className="text-lg font-bold text-slate-900">
								Rs. {Number(viewing.total_amount).toLocaleString()}
							</span>
						</div>
					</div>
				</div>
			)}
		</div>
	);
};

export default AdminOrderPage;