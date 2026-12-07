import {
	Package,
	User,
	ShoppingCart,
	Mail,
	Phone,
	ShieldCheck,
	LogOut,
	ArrowRight,
	Store,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import ShowInitial from "../../components/common/ShowInitial";
import ShowName from "../../components/common/ShowName";
import ShowEmail from "../../components/common/ShowEmail";
import ShowPhoneNumber from "../../components/common/ShowPhoneNumber";

const AccountPage = () => {
	const navigate = useNavigate();
	const { totalItems, subtotal } = useCart();

	const handleLogout = () => {
		["token", "user", "seller", "admin"].forEach((key) =>
			localStorage.removeItem(key),
		);

		navigate("/", { replace: true });
	};

	return (
		<div className="min-h-screen bg-slate-50 text-slate-900">
			{/* ================= NAVBAR ================= */}
			<header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="flex h-20 items-center justify-between gap-6">
						{/* Logo */}
						<Link to="/homepage" className="flex shrink-0 items-center gap-3">
							<div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
								<Package size={23} />
							</div>

							<div className="hidden sm:block">
								<h1 className="text-lg font-bold tracking-tight">Martify</h1>

								<p className="text-xs text-slate-500">Your neighborhood mart</p>
							</div>
						</Link>

						{/* Navigation */}
						<nav className="flex items-center gap-2 sm:gap-4">
							<Link
								to="/homepage"
								className="hidden text-sm font-medium text-slate-600 transition hover:text-indigo-600 sm:block"
							>
								Shop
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
								className="flex h-11 items-center gap-2 rounded-xl bg-indigo-50 px-4 text-sm font-semibold text-indigo-600"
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
				{/* ================= PAGE HEADER ================= */}
				<div className="mb-8">
					<p className="text-sm font-semibold text-indigo-600">My account</p>

					<h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
						Account overview
					</h2>

					<p className="mt-2 text-sm text-slate-500">
						View your profile details, cart and orders.
					</p>
				</div>

				{/* ================= PROFILE CARD ================= */}
				<section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
					<div className="bg-linear-to-br from-indigo-600 to-violet-700 px-6 py-8 sm:px-8">
						<div className="flex items-center gap-4">
							{/* Profile Initial */}
							<ShowInitial />

							<div>
								<p className="text-sm font-medium text-indigo-100">
									Welcome back
								</p>

								<ShowName />

								<ShowEmail />
							</div>
						</div>
					</div>

					{/* Profile Details */}
					<div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
						<div className="flex items-center gap-3 p-5">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
								<Mail size={18} />
							</div>

							<div className="min-w-0">
								<p className="text-xs font-medium text-slate-400">Email</p>

								<ShowEmail className="text-slate-700" />
							</div>
						</div>

						<div className="flex items-center gap-3 p-5">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
								<Phone size={18} />
							</div>

							<div>
								<p className="text-xs font-medium text-slate-400">Phone</p>

								<ShowPhoneNumber />
							</div>
						</div>

						<div className="flex items-center gap-3 p-5">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
								<ShieldCheck size={18} />
							</div>

							<div>
								<p className="text-xs font-medium text-slate-400">
									Account type
								</p>

								<p className="mt-1 text-sm font-semibold text-slate-700">
									Customer
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* ================= ACCOUNT GRID ================= */}
				<div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
					{/* ================= LEFT COLUMN ================= */}
					<div className="space-y-6 lg:col-span-2">
						{/* Quick Actions */}
						<section>
							<div className="mb-4">
								<h3 className="text-lg font-bold text-slate-900">
									Quick actions
								</h3>

								<p className="mt-1 text-sm text-slate-500">
									Jump to the things you use most.
								</p>
							</div>

							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								{/* Shop */}
								<Link
									to="/homepage"
									className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60"
								>
									<div className="flex items-center gap-4">
										<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
											<Store size={21} />
										</div>

										<div>
											<h4 className="text-sm font-semibold text-slate-900">
												Continue shopping
											</h4>

											<p className="mt-1 text-xs text-slate-500">
												Browse approved products
											</p>
										</div>
									</div>

									<ArrowRight
										size={18}
										className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
									/>
								</Link>

								{/* Cart */}
								<Link
									to="/cart"
									className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-200/60"
								>
									<div className="flex items-center gap-4">
										<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
											<ShoppingCart size={21} />
										</div>

										<div>
											<h4 className="text-sm font-semibold text-slate-900">
												My cart
											</h4>

											<p className="mt-1 text-xs text-slate-500">
												{totalItems} {totalItems === 1 ? "item" : "items"} in
												your cart
											</p>
										</div>
									</div>

									<ArrowRight
										size={18}
										className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-indigo-600"
									/>
								</Link>
							</div>
						</section>

						{/* Recent Orders */}
						<section className="rounded-2xl border border-slate-200 bg-white">
							<div className="border-b border-slate-200 p-5 sm:p-6">
								<h3 className="text-lg font-bold text-slate-900">
									Recent orders
								</h3>

								<p className="mt-1 text-xs text-slate-500">
									Your latest purchases will appear here
								</p>
							</div>

							<div className="px-5 py-12 text-center sm:px-6">
								<Package size={40} className="mx-auto text-slate-300" />

								<p className="mt-3 text-sm font-semibold text-slate-700">
									No orders yet
								</p>

								<p className="mt-1 text-xs text-slate-400">
									Order history is coming soon.
								</p>
							</div>
						</section>
					</div>

					{/* ================= RIGHT COLUMN ================= */}
					<aside className="space-y-6">
						{/* Cart Summary */}
						<section className="rounded-2xl border border-slate-200 bg-white p-5">
							<div className="flex items-center gap-3">
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									<ShoppingCart size={18} />
								</div>

								<div>
									<h3 className="text-sm font-bold text-slate-900">
										Cart summary
									</h3>

									<p className="mt-0.5 text-xs text-slate-400">
										What is in your cart right now
									</p>
								</div>
							</div>

							<div className="mt-5 space-y-3 text-sm">
								<div className="flex justify-between text-slate-600">
									<span>Items</span>
									<span className="font-semibold text-slate-800">
										{totalItems}
									</span>
								</div>

								<div className="flex justify-between text-slate-600">
									<span>Subtotal</span>
									<span className="font-semibold text-slate-800">
										Rs. {subtotal.toLocaleString()}
									</span>
								</div>
							</div>

							<Link
								to="/cart"
								className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
							>
								View cart
								<ArrowRight size={16} />
							</Link>
						</section>

						{/* Logout */}
						<button
							type="button"
							onClick={handleLogout}
							className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-white px-5 py-3.5 text-sm font-semibold text-red-600 transition hover:border-red-200 hover:bg-red-50"
						>
							<LogOut size={18} />
							Logout
						</button>
					</aside>
				</div>
			</main>

			{/* ================= FOOTER ================= */}
			<footer className="border-t border-slate-200 bg-white">
				<div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
					<div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
								<Package size={20} />
							</div>

							<div>
								<p className="font-bold">Martify</p>

								<p className="text-xs text-slate-500">Your neighborhood mart</p>
							</div>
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

export default AccountPage;