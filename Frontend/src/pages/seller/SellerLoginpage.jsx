import {
	ArrowRight,
	Eye,
	LockKeyhole,
	Mail,
	Package,
	ShieldCheck,
	EyeOff,
	Store,
} from "lucide-react";

import { Link } from "react-router-dom";

import SellerLoginPageHook from "../../hooks/seller/SellerLoginPageHook";

const SellerLoginPage = () => {
	const { formData, showPassword, togglePassword, handleChange, handleSubmit } =
		SellerLoginPageHook();
	return (
		<div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">
			<div className="w-full max-w-5xl grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl">
				{/* Left Side */}
				<div className="flex relative bg-slate-900 p-6 sm:p-8 lg:p-12 text-white flex-col justify-between overflow-hidden">
					{/* Background Decoration */}
					<div className="absolute -top-32 -right-32 size-80 rounded-full bg-indigo-500/20 blur-3xl" />
					<div className="absolute -bottom-32 -left-32 size-80 rounded-full bg-cyan-500/10 blur-3xl" />

					<div className="relative">
						{/* Logo */}
						<Link to="/seller/login" className="flex items-center gap-3 w-fit">
							<div className="size-11 rounded-xl bg-indigo-500 flex items-center justify-center">
								<Package size={23} />
							</div>

							<div>
								<h1 className="text-lg font-bold">StockFlow</h1>

								<p className="text-xs text-slate-400">Inventory Management</p>
							</div>
						</Link>

						{/* Hero Text */}
						<div className="mt-8 lg:mt-24 max-w-md">
							<p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-400">
								Seller Portal
							</p>

							<h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight">
								Grow your business with confidence.
							</h2>

							<p className="mt-4 lg:mt-6 text-sm sm:text-base leading-7 text-slate-400">
								Manage your products, track inventory, monitor orders, and keep
								your store operations running smoothly.
							</p>
						</div>
					</div>

					{/* Security */}
					<div className="relative flex items-center gap-3 text-sm text-slate-400 mt-8 lg:mt-0">
						<ShieldCheck size={18} className="text-emerald-400" />
						Secure seller access
					</div>
				</div>

				{/* Right Side */}
				<div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">
					<div className="w-full max-w-md">
						{/* Heading */}
						<div className="mb-8">
							<div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5">
								<Store size={15} className="text-indigo-600" />

								<span className="text-xs font-semibold text-indigo-600">
									Seller
								</span>
							</div>

							<h2 className="text-3xl font-bold text-slate-900">
								Seller sign in
							</h2>

							<p className="mt-2 text-sm text-slate-500">
								Sign in to access your seller dashboard
							</p>
						</div>

						{/* Form */}
						<form className="space-y-5" onSubmit={handleSubmit}>
							{/* Email */}
							<div>
								<label
									htmlFor="email"
									className="mb-2 block text-sm font-medium text-slate-700"
								>
									Seller email address
								</label>

								<div className="relative">
									<Mail
										size={18}
										className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
									/>

									<input
										id="email"
										name="email"
										value={formData.name}
										onChange={handleChange}
										type="email"
										placeholder="seller@example.com"
										className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
									/>
								</div>
							</div>

							{/* Password */}
							<div>
								<div className="mb-2 flex items-center justify-between">
									<label
										htmlFor="password"
										className="text-sm font-medium text-slate-700"
									>
										Password
									</label>

									<Link
										to="/seller/forgot-password"
										className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
									>
										Forgot password?
									</Link>
								</div>

								<div className="relative">
									<LockKeyhole
										size={18}
										className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
									/>

									<input
										id="password"
										name="password"
										value={formData.password}
										onChange={handleChange}
										type={showPassword ? "text" : "password"}
										placeholder="Enter your password"
										className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
									/>

									<button
										type="button"
										onClick={togglePassword}
										className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
									>
										{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
									</button>
								</div>
							</div>

							{/* Remember */}
							<label className="flex cursor-pointer items-center gap-2">
								<input
									type="checkbox"
									className="size-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
								/>

								<span className="text-sm text-slate-600">
									Keep me signed in
								</span>
							</label>

							{/* Login Button */}
							<button
								type="submit"
								className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700"
							>
								Sign in as seller
								<ArrowRight size={18} />
							</button>
						</form>

						<div className="relative my-8">
							<div className="absolute inset-0 flex items-center">
								<div className="w-full border-t border-slate-200" />
							</div>

							<div className="relative flex justify-center">
								<span className="bg-white px-4 text-sm text-slate-400">
									New here?
								</span>
							</div>
						</div>

						{/* Signup Link */}
						<Link
							to="/seller/signup"
							className="flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
						>
							Create a seller account
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SellerLoginPage;
