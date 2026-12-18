import { useState } from "react";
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
	Pencil,
	Trash2,
	Layers,
	X,
	XCircle,
} from "lucide-react";

import { Link } from "react-router-dom";
import ShowAdminName from "../../components/admin/ShowAdminName";
import AdminCategoriesHook from "../../hooks/admin/AdminCategoriesHook";

const AdminCategories = () => {
	const { categories, loading, error, renameCategory, deleteCategory } =
		AdminCategoriesHook();

	const [search, setSearch] = useState("");
	const [message, setMessage] = useState("");

	// rename modal
	const [editing, setEditing] = useState(null); // category being renamed
	const [newName, setNewName] = useState("");
	const [saving, setSaving] = useState(false);
	const [modalError, setModalError] = useState("");

	const [deletingId, setDeletingId] = useState(null);

	// ---------- Stats ----------
	const totalCategories = categories.length;
	const usedCategories = categories.filter((c) => c.product_count > 0).length;
	const emptyCategories = totalCategories - usedCategories;
	const totalProducts = categories.reduce((sum, c) => sum + c.product_count, 0);

	// ---------- Search ----------
	const term = search.trim().toLowerCase();
	const visibleCategories = categories.filter((c) =>
		c.name.toLowerCase().includes(term),
	);

	// ---------- Rename ----------
	const openEdit = (category) => {
		setEditing(category);
		setNewName(category.name);
		setModalError("");
	};

	const closeEdit = () => {
		setEditing(null);
		setModalError("");
	};

	const handleRename = async (e) => {
		e.preventDefault();

		const name = newName.trim();

		if (!name) {
			setModalError("Category name is required.");
			return;
		}

		if (name === editing.name) {
			closeEdit();
			return;
		}

		setSaving(true);
		const result = await renameCategory(editing.id, name);
		setSaving(false);

		if (!result.ok) {
			setModalError(result.message);
			return;
		}

		setMessage("");
		closeEdit();
	};

	// ---------- Delete ----------
	const handleDelete = async (category) => {
		if (!window.confirm(`Delete the category "${category.name}"?`)) return;

		setDeletingId(category.id);
		setMessage("");

		const result = await deleteCategory(category.id);
		if (!result.ok) setMessage(result.message);

		setDeletingId(null);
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
						<a
							href="https://www.google.com"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition"
						>
							<Package size={19} />
							<span className="text-sm font-medium">Inventory</span>
						</a>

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

						<Link
							className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition"
							to="/admin/addcategory"
						>
							<Plus size={18} />
							Add Category
						</Link>
					</div>

					{message && (
						<div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
							{message}
						</div>
					)}

					{/* ================= STAT CARDS ================= */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
						<div className="bg-white border border-slate-200 rounded-xl p-5">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-slate-500">Total Categories</p>
									<h2 className="text-2xl font-bold text-slate-800 mt-2">
										{totalCategories}
									</h2>
								</div>

								<div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
									<Tag size={21} className="text-indigo-600" />
								</div>
							</div>
						</div>

						<div className="bg-white border border-slate-200 rounded-xl p-5">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-slate-500">In Use</p>
									<h2 className="text-2xl font-bold text-slate-800 mt-2">
										{usedCategories}
									</h2>
									<p className="text-xs text-emerald-600 mt-2">
										Have at least one product
									</p>
								</div>

								<div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center">
									<Layers size={21} className="text-emerald-600" />
								</div>
							</div>
						</div>

						<div className="bg-white border border-slate-200 rounded-xl p-5">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-slate-500">Empty Categories</p>
									<h2 className="text-2xl font-bold text-slate-800 mt-2">
										{emptyCategories}
									</h2>
									<p className="text-xs text-slate-400 mt-2">No products yet</p>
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
										{totalProducts}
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

					{/* ================= TABLE ================= */}
					<div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
						<div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
							<div>
								<h2 className="text-lg font-semibold text-slate-800">
									All Categories
								</h2>
								<p className="text-sm text-slate-400 mt-1">
									{visibleCategories.length} of {totalCategories} categories
									shown
								</p>
							</div>

							<div className="relative">
								<Search
									size={17}
									className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
								/>

								<input
									type="text"
									value={search}
									onChange={(e) => setSearch(e.target.value)}
									placeholder="Search categories..."
									className="w-64 h-10 pl-9 pr-3 rounded-lg bg-slate-50 border border-slate-200 text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
								/>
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
									Failed to load categories
								</p>
								<p className="mt-1 text-xs text-red-500">{error}</p>
							</div>
						) : visibleCategories.length === 0 ? (
							<div className="py-16 text-center">
								<Tag size={40} className="mx-auto mb-3 text-slate-300" />
								<p className="text-sm font-semibold text-slate-600">
									{totalCategories === 0
										? "No categories yet"
										: "No categories match your search"}
								</p>
								<p className="mt-1 text-xs text-slate-400">
									{totalCategories === 0
										? "Add a category so sellers can use it for their products."
										: "Try a different name."}
								</p>
							</div>
						) : (
							<div className="overflow-x-auto">
								<table className="w-full">
									<thead className="bg-slate-50 border-b border-slate-200">
										<tr>
											<th className="text-left px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
												Category
											</th>

											<th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
												Products
											</th>

											<th className="text-center px-6 py-4 text-xs font-semibold text-slate-500 uppercase">
												Actions
											</th>
										</tr>
									</thead>

									<tbody className="divide-y divide-slate-100">
										{visibleCategories.map((category) => (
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
																{category.sku}
															</p>
														</div>
													</div>
												</td>

												<td className="px-6 py-4 text-center">
													<span className="inline-flex items-center justify-center min-w-9 h-9 px-2 rounded-lg bg-indigo-50 text-indigo-600 text-sm font-semibold">
														{category.product_count}
													</span>
												</td>

												<td className="px-6 py-4">
													<div className="flex items-center justify-center gap-2">
														<button
															type="button"
															onClick={() => openEdit(category)}
															className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition"
															title="Rename category"
														>
															<Pencil size={17} />
														</button>

														<button
															type="button"
															disabled={deletingId === category.id}
															onClick={() => handleDelete(category)}
															className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-500 hover:bg-red-50 transition disabled:opacity-50"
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
						)}

						{!loading && !error && totalCategories > 0 && (
							<div className="px-6 py-4 border-t border-slate-200">
								<p className="text-sm text-slate-500">
									Showing{" "}
									<span className="font-medium text-slate-700">
										{visibleCategories.length}
									</span>{" "}
									of{" "}
									<span className="font-medium text-slate-700">
										{totalCategories}
									</span>{" "}
									categories
								</p>
							</div>
						)}
					</div>
				</div>
			</main>

			{/* ================= RENAME MODAL ================= */}
			{editing && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
					<form
						onSubmit={handleRename}
						className="w-full max-w-sm rounded-2xl bg-white shadow-xl"
					>
						<div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
							<h2 className="text-lg font-bold text-slate-800">
								Rename category
							</h2>

							<button
								type="button"
								onClick={closeEdit}
								className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50"
							>
								<X size={18} />
							</button>
						</div>

						<div className="space-y-3 px-6 py-5">
							{modalError && (
								<p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
									{modalError}
								</p>
							)}

							<label
								htmlFor="category-name"
								className="block text-sm font-semibold text-slate-700"
							>
								Category name
							</label>

							<input
								id="category-name"
								type="text"
								value={newName}
								onChange={(e) => {
									setNewName(e.target.value);
									setModalError("");
								}}
								autoFocus
								className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
							/>
						</div>

						<div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
							<button
								type="button"
								onClick={closeEdit}
								className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
							>
								Cancel
							</button>

							<button
								type="submit"
								disabled={saving}
								className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
							>
								{saving ? "Saving..." : "Save"}
							</button>
						</div>
					</form>
				</div>
			)}
		</div>
	);
};

export default AdminCategories;
