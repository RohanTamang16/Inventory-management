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
	Eye,
	Edit,
	Trash2,
	Layers,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowAdminName from "../../components/admin/ShowAdminName";

const AdminCategories = () => {
	const categories = [
		{
			id: 1,
			name: "Electronics",
			description: "Electronic devices and accessories",
			products: 42,
			status: "Active",
			created: "Sep 01, 2026",
		},
		{
			id: 2,
			name: "Groceries",
			description: "Fresh food and grocery products",
			products: 86,
			status: "Active",
			created: "Aug 28, 2026",
		},
		{
			id: 3,
			name: "Fruits & Vegetables",
			description: "Fresh fruits and vegetables",
			products: 35,
			status: "Active",
			created: "Aug 25, 2026",
		},
		{
			id: 4,
			name: "Beverages",
			description: "Soft drinks, juices and beverages",
			products: 28,
			status: "Active",
			created: "Aug 20, 2026",
		},
		{
			id: 5,
			name: "Household",
			description: "Household essentials and supplies",
			products: 31,
			status: "Active",
			created: "Aug 18, 2026",
		},
		{
			id: 6,
			name: "Personal Care",
			description: "Personal care and hygiene products",
			products: 24,
			status: "Inactive",
			created: "Aug 15, 2026",
		},
		{
			id: 7,
			name: "Snacks",
			description: "Chips, biscuits and other snacks",
			products: 19,
			status: "Active",
			created: "Aug 12, 2026",
		},
		{
			id: 8,
			name: "Stationery",
			description: "Office and school stationery",
			products: 16,
			status: "Inactive",
			created: "Aug 10, 2026",
		},
	];

	const getStatusStyle = (status) => {
		if (status === "Active") {
			return "bg-emerald-50 text-emerald-600";
		}

		return "bg-slate-100 text-slate-500";
	};

	return (
		<div className="min-h-screen bg-slate-100 flex">
			<aside className="w-64 bg-white border-r border-slate-200 fixed left-0 top-0 bottom-0 flex flex-col">
				<div className="h-20 px-6 flex items-center border-b border-slate-100">
					<div className="flex items-center gap-3">
						<div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
							<ShoppingCart size={22} className="text-white" />
						</div>

						<div>
							<h1 className="text-lg font-bold text-slate-800">Martify</h1>

							<p className="text-xs text-slate-400">Admin Panel</p>
						</div>
					</div>
				</div>

				<div className="flex-1 px-4 py-6 overflow-y-auto">
					<p className="px-3 mb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
						Main Menu
					</p>

					<nav className="space-y-1">
						<Link
							to="/admin/dashboard"
							className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition"
						>
							<LayoutDashboard size={19} />
							<span className="text-sm font-medium">Dashboard</span>
						</Link>

						<Link
							to="/admin/products"
							className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition"
						>
							<Package size={19} />
							<span className="text-sm font-medium">Products</span>
						</Link>

						<Link
							to="/admin/orders"
							className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition"
						>
							<ShoppingCart size={19} />
							<span className="text-sm font-medium">Orders</span>
						</Link>

						<Link
							to="/admin/categories"
							className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-indigo-50 text-indigo-600 transition"
						>
							<Tag size={19} />
							<span className="text-sm font-semibold">Categories</span>
						</Link>
					</nav>

					<p className="px-3 mt-8 mb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
						Management
					</p>

					<nav className="space-y-1">
						<Link
							to="/admin/inventory"
							className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition"
						>
							<Package size={19} />
							<span className="text-sm font-medium">Inventory</span>
						</Link>

						<Link
							to="/admin/reports"
							className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition"
						>
							<BarChart3 size={19} />
							<span className="text-sm font-medium">Reports</span>
						</Link>

						<Link
							to="/admin/settings"
							className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition"
						>
							<Settings size={19} />
							<span className="text-sm font-medium">Settings</span>
						</Link>
					</nav>
				</div>

				<div className="p-4 border-t border-slate-100">
					<Link
						to="/login"
						className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-red-50 hover:text-red-500 transition"
					>
						<LogOut size={19} />

						<span className="text-sm font-medium">Logout</span>
					</Link>
				</div>
			</aside>

			<main className="ml-64 flex-1">
				<header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
					<div className="relative w-96">
						<Search
							size={19}
							className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
						/>

						<input
							type="text"
							placeholder="Search anything..."
							className="w-full h-10 pl-10 pr-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
						/>
					</div>

					<div className="flex items-center gap-6">
						<Link
							to="/admin/notifications"
							className="relative text-slate-500 hover:text-indigo-600 transition"
						>
							<Bell size={21} />

							<span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
						</Link>

						<Link to="/admin/profile" className="flex items-center gap-3">
							<div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
								<Users size={19} className="text-indigo-600" />
							</div>

							<div className="hidden md:block">
								<ShowAdminName />

								<p className="text-xs text-slate-400">Administrator</p>
							</div>
						</Link>
					</div>
				</header>

				<div className="p-8">
					<div className="flex items-center justify-between mb-8">
						<div>
							<h1 className="text-2xl font-bold text-slate-800">Categories</h1>

							<p className="text-sm text-slate-500 mt-1">
								Manage your product categories
							</p>
						</div>

						<Link className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition" 
                        to='/admin/addcategory'
                        >
							<Plus size={18} />
							Add Category
						</Link>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
						<div className="bg-white border border-slate-200 rounded-xl p-5">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-slate-500">Total Categories</p>

									<h2 className="text-2xl font-bold text-slate-800 mt-2">24</h2>

									<p className="text-xs text-emerald-600 mt-2">+3 this month</p>
								</div>

								<div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
									<Tag size={21} className="text-indigo-600" />
								</div>
							</div>
						</div>

						<div className="bg-white border border-slate-200 rounded-xl p-5">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-slate-500">Active Categories</p>

									<h2 className="text-2xl font-bold text-slate-800 mt-2">20</h2>

									<p className="text-xs text-emerald-600 mt-2">83.3% active</p>
								</div>

								<div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center">
									<Layers size={21} className="text-emerald-600" />
								</div>
							</div>
						</div>

						<div className="bg-white border border-slate-200 rounded-xl p-5">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-slate-500">Inactive Categories</p>

									<h2 className="text-2xl font-bold text-slate-800 mt-2">4</h2>

									<p className="text-xs text-slate-400 mt-2">
										16.7% of categories
									</p>
								</div>

								<div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center">
									<Tag size={21} className="text-slate-500" />
								</div>
							</div>
						</div>

						<div className="bg-white border border-slate-200 rounded-xl p-5">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-slate-500">Total Products</p>

									<h2 className="text-2xl font-bold text-slate-800 mt-2">
										281
									</h2>

									<p className="text-xs text-emerald-600 mt-2">
										Across all categories
									</p>
								</div>

								<div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
									<Package size={21} className="text-indigo-600" />
								</div>
							</div>
						</div>
					</div>

					<div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
						<div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
							<div>
								<h2 className="text-lg font-semibold text-slate-800">
									All Categories
								</h2>

								<p className="text-sm text-slate-400 mt-1">
									View and manage product categories
								</p>
							</div>

							<div className="relative">
								<Search
									size={17}
									className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
								/>

								<input
									type="text"
									placeholder="Search categories..."
									className="w-64 h-10 pl-9 pr-3 rounded-lg bg-slate-50 border border-slate-200 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
								/>
							</div>
						</div>

						<div className="overflow-x-auto">
							<table className="w-full">
								<thead className="bg-slate-50 border-b border-slate-200">
									<tr>
										<th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
											Category
										</th>

										<th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
											Description
										</th>

										<th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
											Products
										</th>

										<th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
											Created
										</th>

										<th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
											Status
										</th>

										<th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
											Actions
										</th>
									</tr>
								</thead>

								<tbody className="divide-y divide-slate-100">
									{categories.map((category) => (
										<tr
											key={category.id}
											className="hover:bg-slate-50 transition"
										>
											<td className="px-6 py-4">
												<div className="flex items-center gap-3">
													<div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
														<Tag size={18} className="text-indigo-600" />
													</div>

													<div>
														<p className="text-sm font-semibold text-slate-700">
															{category.name}
														</p>

														<p className="text-xs text-slate-400 mt-0.5">
															CAT-{String(category.id).padStart(3, "0")}
														</p>
													</div>
												</div>
											</td>

											<td className="px-6 py-4">
												<p className="text-sm text-slate-500 max-w-xs">
													{category.description}
												</p>
											</td>

											<td className="px-6 py-4 text-center">
												<span className="inline-flex items-center justify-center min-w-9 h-9 px-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-semibold">
													{category.products}
												</span>
											</td>

											<td className="px-6 py-4 text-sm text-slate-600">
												{category.created}
											</td>

											<td className="px-6 py-4 text-center">
												<span
													className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
														category.status,
													)}`}
												>
													{category.status}
												</span>
											</td>

											<td className="px-6 py-4">
												<div className="flex items-center justify-center gap-2">
													<Link
														to={`/admin/categories/${category.id}`}
														className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition"
														title="View category"
													>
														<Eye size={17} />
													</Link>

													<Link
														to={`/admin/categories/edit/${category.id}`}
														className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition"
														title="Edit category"
													>
														<Edit size={17} />
													</Link>

													<button
														className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-500 hover:bg-red-50 transition"
														title="Delete category"
													>
														<Trash2 size={17} />
													</button>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>

						<div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
							<p className="text-sm text-slate-500">
								Showing <span className="font-medium text-slate-700">1</span> to{" "}
								<span className="font-medium text-slate-700">8</span> of{" "}
								<span className="font-medium text-slate-700">24</span>{" "}
								categories
							</p>

							<div className="flex items-center gap-2">
								<button
									disabled
									className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-300 cursor-not-allowed"
								>
									Previous
								</button>

								<button className="w-9 h-9 rounded-lg bg-indigo-600 text-white text-sm font-medium">
									1
								</button>

								<button className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 text-sm hover:bg-slate-50">
									2
								</button>

								<button className="w-9 h-9 rounded-lg border border-slate-200 text-slate-600 text-sm hover:bg-slate-50">
									3
								</button>

								<button className="px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50">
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

export default AdminCategories;
