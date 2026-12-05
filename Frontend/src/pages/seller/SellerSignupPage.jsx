import {
	ArrowRight,
	Eye,
	EyeOff,
	LockKeyhole,
	Mail,
	Package,
	Phone,
	ShieldCheck,
	Store,
	User,
} from "lucide-react";

import { Link } from "react-router-dom";

import SellerSignupPageHook from "../../hooks/seller/SellerSignupPageHook";

const inputClass =
	"h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10";

const SellerSignupPage = () => {
	const {
		formData,
		showPassword,
		showConfirmPassword,
		loading,
		error,
		success,
		togglePassword,
		toggleConfirmPassword,
		handleChange,
		handleSubmit,
	} = SellerSignupPageHook();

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
								Start selling with confidence.
							</h2>

							<p className="mt-4 lg:mt-6 text-sm sm:text-base leading-7 text-slate-400">
								Create your seller account to submit products, track approvals,
								and manage your inventory in one place.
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
						<div className="mb-6">
							<div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5">
								<Store size={15} className="text-indigo-600" />

								<span className="text-xs font-semibold text-indigo-600">
									Seller
								</span>
							</div>

							<h2 className="text-3xl font-bold text-slate-900">
								Create seller account
							</h2>

							<p className="mt-2 text-sm text-slate-500">
								Fill in your details to get started
							</p>
						</div>

						{/* Error */}
						{error && (
							<div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
								{error}
							</div>
						)}

						{/* Success */}
						{success && (
							<div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-600">
								{success}
							</div>
						)}

						{/* Form */}
						<form className="space-y-4" onSubmit={handleSubmit}>
							{/* Full name */}
							<div>
								<label
									htmlFor="name"
									className="mb-2 block text-sm font-medium text-slate-700"
								>
									Full name
								</label>

								<div className="relative">
									<User
										size={18}
										className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
									/>

									<input
										id="name"
										name="name"
										type="text"
										value={formData.name}
										onChange={handleChange}
										placeholder="John Doe"
										required
										className={inputClass}
									/>
								</div>
							</div>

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
										type="email"
										value={formData.email}
										onChange={handleChange}
										placeholder="seller@example.com"
										required
										className={inputClass}
									/>
								</div>
							</div>

							{/* Phone */}
							<div>
								<label
									htmlFor="phone_number"
									className="mb-2 block text-sm font-medium text-slate-700"
								>
									Phone number
								</label>

								<div className="relative">
									<Phone
										size={18}
										className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
									/>

									<input
										id="phone_number"
										name="phone_number"
										type="tel"
										inputMode="numeric"
										maxLength={10}
										value={formData.phone_number}
										onChange={handleChange}
										placeholder="9800000000"
										required
										className={inputClass}
									/>
								</div>

								<p className="mt-1.5 text-xs text-slate-400">
									Enter exactly 10 digits.
								</p>
							</div>

							{/* Password */}
							<div>
								<label
									htmlFor="password"
									className="mb-2 block text-sm font-medium text-slate-700"
								>
									Password
								</label>

								<div className="relative">
									<LockKeyhole
										size={18}
										className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
									/>

									<input
										id="password"
										name="password"
										type={showPassword ? "text" : "password"}
										value={formData.password}
										onChange={handleChange}
										placeholder="Create a strong password"
										required
										className={`${inputClass} pr-12`}
									/>

									<button
										type="button"
										onClick={togglePassword}
										className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-slate-800"
									>
										{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
									</button>
								</div>

								<p className="mt-1.5 text-xs text-slate-400">
									At least 8 characters with uppercase, lowercase, a number and
									a special character (@$!%*?&).
								</p>
							</div>

							{/* Confirm password */}
							<div>
								<label
									htmlFor="confirmPassword"
									className="mb-2 block text-sm font-medium text-slate-700"
								>
									Confirm password
								</label>

								<div className="relative">
									<LockKeyhole
										size={18}
										className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
									/>

									<input
										id="confirmPassword"
										name="confirmPassword"
										type={showConfirmPassword ? "text" : "password"}
										value={formData.confirmPassword}
										onChange={handleChange}
										placeholder="Confirm your password"
										required
										className={`${inputClass} pr-12`}
									/>

									<button
										type="button"
										onClick={toggleConfirmPassword}
										className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-slate-800"
									>
										{showConfirmPassword ? (
											<EyeOff size={18} />
										) : (
											<Eye size={18} />
										)}
									</button>
								</div>
							</div>

							{/* Submit */}
							<button
								type="submit"
								disabled={loading}
								className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
							>
								{loading ? "Creating account..." : "Create seller account"}
								{!loading && <ArrowRight size={18} />}
							</button>
						</form>

						{/* Divider */}
						<div className="relative my-6">
							<div className="absolute inset-0 flex items-center">
								<div className="w-full border-t border-slate-200" />
							</div>

							<div className="relative flex justify-center">
								<span className="bg-white px-4 text-sm text-slate-400">
									Already a seller?
								</span>
							</div>
						</div>

						<Link
							to="/seller/login"
							className="flex h-12 w-full items-center justify-center rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
						>
							Sign in as seller
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SellerSignupPage;