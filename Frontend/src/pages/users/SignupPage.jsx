import {
	ArrowLeft,
	Eye,
	EyeOff,
	LockKeyhole,
	Mail,
	Package,
	Phone,
	ShieldCheck,
	User,
} from "lucide-react";
import { Link } from "react-router-dom";
import SignupPageHook from "../../hooks/SignupPageHook";

const inputClass =
	"h-10 w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 text-xs text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/10";

const SignupPage = () => {
	const {
		formData,
		agreed,
		showPassword,
		showConfirmPassword,
		loading,
		error,
		success,
		togglePassword,
		toggleConfirmPassword,
		toggleAgreed,
		handleChange,
		handleSubmit,
	} = SignupPageHook();

	return (
		<div className="min-h-screen w-full bg-slate-950 p-3 sm:p-4">
			<div className="mx-auto grid min-h-[calc(100vh-2rem)] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl lg:grid-cols-2">
				{/* ================= LEFT SIDE ================= */}
				<div className="relative hidden overflow-hidden bg-slate-900 p-10 text-white lg:flex lg:flex-col lg:justify-between">
					<div className="absolute -right-32 -top-32 size-80 rounded-full bg-indigo-500/20 blur-3xl" />
					<div className="absolute -bottom-32 -left-32 size-80 rounded-full bg-cyan-500/10 blur-3xl" />

					<div className="relative z-10">
						<Link to="/" className="flex w-fit items-center gap-3">
							<div className="flex size-10 items-center justify-center rounded-xl bg-indigo-500">
								<Package size={21} />
							</div>
							<div>
								<h1 className="text-base font-bold">StockFlow</h1>
								<p className="text-[11px] text-slate-400">Inventory Management</p>
							</div>
						</Link>

						<div className="mt-24 max-w-md">
							<p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
								User Portal
							</p>
							<h2 className="text-4xl font-bold leading-tight">
								Take control of your inventory.
							</h2>
							<p className="mt-5 text-sm leading-6 text-slate-400">
								Create your account and manage products, stock, orders,
								suppliers and reports from one place.
							</p>
						</div>
					</div>

					<div className="relative z-10 flex items-center gap-2 text-xs text-slate-400">
						<ShieldCheck size={16} className="text-emerald-400" />
						Secure user environment
					</div>
				</div>

				{/* ================= RIGHT SIDE ================= */}
				<div className="flex items-center justify-center px-5 py-8 sm:px-8 lg:px-10">
					<div className="w-full max-w-sm">
						<Link
							to="/"
							className="mb-4 flex w-fit items-center gap-2 text-xs font-medium text-slate-500 transition hover:text-slate-900"
						>
							<ArrowLeft size={15} />
							Back to login
						</Link>

						<div className="mb-4">
							<h2 className="text-2xl font-bold text-slate-900">Create account</h2>
							<p className="mt-1 text-xs text-slate-500">Set up your profile</p>
						</div>

						{error && (
							<div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
								{error}
							</div>
						)}

						{success && (
							<div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-600">
								{success}
							</div>
						)}

						{/* ================= FORM ================= */}
						<form className="space-y-3" onSubmit={handleSubmit}>
							{/* Full Name */}
							<div>
								<label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-700">
									Full name
								</label>
								<div className="relative">
									<User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
									<input
										id="name"
										name="name"
										type="text"
										value={formData.name}
										onChange={handleChange}
										placeholder="John Doe"
										minLength={2}
										maxLength={100}
										required
										className={inputClass}
									/>
								</div>
							</div>

							{/* Email */}
							<div>
								<label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-700">
									Email address
								</label>
								<div className="relative">
									<Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
									<input
										id="email"
										name="email"
										type="email"
										value={formData.email}
										onChange={handleChange}
										placeholder="you@example.com"
										maxLength={100}
										required
										className={inputClass}
									/>
								</div>
							</div>

							{/* Phone number */}
							<div>
								<label htmlFor="phone_number" className="mb-1.5 block text-xs font-medium text-slate-700">
									Phone number
								</label>
								<div className="relative">
									<Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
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
								<p className="mt-1 text-[10px] text-slate-400">Exactly 10 digits.</p>
							</div>

							{/* Password */}
							<div>
								<label htmlFor="password" className="mb-1.5 block text-xs font-medium text-slate-700">
									Password
								</label>
								<div className="relative">
									<LockKeyhole size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
									<input
										id="password"
										name="password"
										type={showPassword ? "text" : "password"}
										value={formData.password}
										onChange={handleChange}
										placeholder="Create a strong password"
										minLength={8}
										required
										className={`${inputClass} pr-10`}
									/>
									<button
										type="button"
										onClick={togglePassword}
										className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
									>
										{showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
									</button>
								</div>
								<p className="mt-1 text-[10px] text-slate-400">
									8+ characters with uppercase, lowercase, a number and one of @$!%*?&
								</p>
							</div>

							{/* Confirm Password */}
							<div>
								<label htmlFor="confirmPassword" className="mb-1.5 block text-xs font-medium text-slate-700">
									Confirm password
								</label>
								<div className="relative">
									<LockKeyhole size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
									<input
										id="confirmPassword"
										name="confirmPassword"
										type={showConfirmPassword ? "text" : "password"}
										value={formData.confirmPassword}
										onChange={handleChange}
										placeholder="Confirm your password"
										required
										className={`${inputClass} pr-10`}
									/>
									<button
										type="button"
										onClick={toggleConfirmPassword}
										className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-600"
									>
										{showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
									</button>
								</div>
							</div>

							{/* Terms */}
							<label className="flex cursor-pointer items-start gap-2 pt-1">
								<input
									type="checkbox"
									checked={agreed}
									onChange={toggleAgreed}
									className="mt-0.5 size-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
								/>
								<span className="text-[10px] leading-4 text-slate-500">
									I agree to the terms of service and understand that this
									account provides access to inventory management tools.
								</span>
							</label>

							{/* Submit */}
							<button
								type="submit"
								disabled={loading}
								className="h-10 w-full rounded-lg bg-indigo-600 text-xs font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
							>
								{loading ? "Creating account..." : "Create account"}
							</button>
						</form>

						<p className="mt-4 text-center text-xs text-slate-500">
							Already have an account?{" "}
							<Link to="/" className="font-semibold text-indigo-600 transition hover:text-indigo-700">
								Sign in
							</Link>
						</p>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignupPage;