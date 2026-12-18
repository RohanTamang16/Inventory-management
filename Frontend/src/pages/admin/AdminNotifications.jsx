import { useState } from "react";
import {
	Bell,
	Package,
	ShoppingCart,
	AlertTriangle,
	XCircle,
	ArrowRight,
	ArrowLeft,
	RefreshCw,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowAdminName from "../../components/admin/ShowAdminName";
import AdminNotificationsHook from "../../hooks/admin/AdminNotificationHook";

const TABS = [
	{ value: "all", label: "All" },
	{ value: "product", label: "Product approvals" },
	{ value: "order", label: "Orders" },
	{ value: "stock", label: "Stock alerts" },
];

const typeIcon = {
	product: <Package size={20} />,
	order: <ShoppingCart size={20} />,
	stock: <AlertTriangle size={20} />,
};

const severityStyle = {
	info: "bg-blue-50 text-blue-600",
	warning: "bg-amber-50 text-amber-600",
	danger: "bg-red-50 text-red-600",
};

const timeAgo = (value) => {
	if (!value) return "";

	const seconds = Math.floor((Date.now() - new Date(value).getTime()) / 1000);

	if (seconds < 60) return "Just now";

	const minutes = Math.floor(seconds / 60);
	if (minutes < 60) return `${minutes} min ago`;

	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;

	const days = Math.floor(hours / 24);
	return `${days} day${days === 1 ? "" : "s"} ago`;
};

const AdminNotifications = () => {
	const {
		notifications: rawNotifications,
		loading,
		error,
		refetch,
	} = AdminNotificationsHook();

	const notifications = Array.isArray(rawNotifications) ? rawNotifications : [];
	const [tab, setTab] = useState("all");

	const count = (type) => notifications.filter((n) => n.type === type).length;

	const visible =
		tab === "all" ? notifications : notifications.filter((n) => n.type === tab);

	return (
		<div className="min-h-screen bg-slate-100 text-slate-900">
			{/* ================= HEADER ================= */}
			<header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
				<div className="mx-auto flex h-20 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
					<Link
						to="/admin/dashboard"
						className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
					>
						<ArrowLeft size={17} />
						Back to dashboard
					</Link>

					<div className="flex items-center gap-3">
						<div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
							<Bell size={20} />
							{notifications.length > 0 && (
								<span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
							)}
						</div>

						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
								A
							</div>

							<div className="hidden text-left sm:block">
								<ShowAdminName />
								<p className="text-xs text-slate-400">Administrator</p>
							</div>
						</div>
					</div>
				</div>
			</header>

			{/* ================= MAIN ================= */}
			<main className="mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
				<div className="mb-6 flex items-end justify-between gap-4">
					<div>
						<p className="text-sm font-medium text-indigo-600">Overview</p>

						<h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
							All notifications
						</h2>

						<p className="mt-2 text-sm text-slate-500">
							{loading
								? "Loading..."
								: `${notifications.length} ${
										notifications.length === 1 ? "item needs" : "items need"
									} your attention`}
						</p>
					</div>

					<button
						type="button"
						onClick={refetch}
						className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
					>
						<RefreshCw size={16} />
						Refresh
					</button>
				</div>

				{/* Tabs */}
				<div className="mb-5 flex flex-wrap gap-2">
					{TABS.map((t) => {
						const total =
							t.value === "all" ? notifications.length : count(t.value);

						return (
							<button
								key={t.value}
								type="button"
								onClick={() => setTab(t.value)}
								className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
									tab === t.value
										? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
										: "border border-slate-200 bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
								}`}
							>
								{t.label} ({total})
							</button>
						);
					})}
				</div>

				{loading ? (
					<div className="flex justify-center py-24">
						<div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
					</div>
				) : error ? (
					<div className="rounded-2xl border border-red-100 bg-white p-10 text-center">
						<XCircle size={42} className="mx-auto mb-3 text-red-500" />
						<p className="text-sm font-semibold text-slate-700">
							Failed to load notifications
						</p>
						<p className="mt-1 text-xs text-red-500">{error}</p>
					</div>
				) : visible.length === 0 ? (
					<div className="rounded-2xl border border-slate-200 bg-white py-20 text-center">
						<Bell size={44} className="mx-auto text-slate-300" />
						<p className="mt-3 text-sm font-semibold text-slate-600">
							You're all caught up
						</p>
						<p className="mt-1 text-xs text-slate-400">
							New notifications will show up here.
						</p>
					</div>
				) : (
					<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
						{visible.map((item) => (
							<Link
								key={item.id}
								to={item.link}
								className="group flex items-start gap-4 border-b border-slate-100 p-5 transition last:border-0 hover:bg-slate-50"
							>
								<div
									className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
										severityStyle[item.severity] || severityStyle.info
									}`}
								>
									{typeIcon[item.type]}
								</div>

								<div className="min-w-0 flex-1">
									<p className="text-sm font-semibold text-slate-800">
										{item.title}
									</p>
									<p className="mt-1 text-sm text-slate-500">{item.message}</p>
									<p className="mt-2 text-xs text-slate-400">
										{timeAgo(item.created_at)}
									</p>
								</div>

								<ArrowRight
									size={18}
									className="mt-1 shrink-0 text-slate-300 transition group-hover:translate-x-1 group-hover:text-indigo-600"
								/>
							</Link>
						))}
					</div>
				)}
			</main>
		</div>
	);
};

export default AdminNotifications;