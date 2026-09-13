import {
	Package,
	ArrowLeft,
	Save,
	Image,
	Boxes,
	Star,
	Tag,
} from "lucide-react";
import { Link } from "react-router-dom";
import AddProductHook from "../../hooks/admin/AddProducthook";

const AddProduct = () => {
	const { formData, handleChange, addProduct } = AddProductHook();
	return (
		<div className="min-h-screen bg-slate-50">
			{" "}
			{/* ========================================= */} {/* HEADER */}{" "}
			{/* ========================================= */}{" "}
			<header className="border-b border-slate-200 bg-white">
				{" "}
				<div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">
					{" "}
					<div className="flex items-center gap-3">
						{" "}
						<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
							{" "}
							<Package size={21} />{" "}
						</div>{" "}
						<div>
							{" "}
							<h1 className="text-lg font-bold text-slate-800">
								{" "}
								Add Product{" "}
							</h1>{" "}
							<p className="text-xs text-slate-400">
								{" "}
								Inventory Management{" "}
							</p>{" "}
						</div>{" "}
					</div>{" "}
					<Link
						to="/admin/products"
						className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
					>
						{" "}
						<ArrowLeft size={17} /> Back to Products{" "}
					</Link>{" "}
				</div>{" "}
			</header>{" "}
			{/* ========================================= */} {/* MAIN */}{" "}
			{/* ========================================= */}{" "}
			<main className="mx-auto max-w-7xl px-8 py-8">
				{" "}
				{/* PAGE TITLE */}{" "}
				<div className="mb-8">
					{" "}
					<h2 className="text-2xl font-bold text-slate-800">
						{" "}
						Create New Product{" "}
					</h2>{" "}
					<p className="mt-1 text-sm text-slate-500">
						{" "}
						Enter the product information below.{" "}
					</p>{" "}
				</div>{" "}
				{/* ========================================= */} {/* FORM */}{" "}
				{/* ========================================= */}{" "}
				<form className="space-y-6" onSubmit={addProduct}>
					{" "}
					{/* ========================================= */}{" "}
					{/* BASIC INFORMATION */}{" "}
					{/* ========================================= */}{" "}
					<div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
						{" "}
						<div className="border-b border-slate-100 px-6 py-5">
							{" "}
							<div className="flex items-center gap-3">
								{" "}
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
									{" "}
									<Package size={20} />{" "}
								</div>{" "}
								<div>
									{" "}
									<h3 className="font-bold text-slate-800">
										{" "}
										Basic Information{" "}
									</h3>{" "}
									<p className="text-xs text-slate-400">
										{" "}
										Product name, SKU and category{" "}
									</p>{" "}
								</div>{" "}
							</div>{" "}
						</div>{" "}
						<div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
							{" "}
							{/* NAME */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Product Name{" "}
								</label>{" "}
								<input
									type="text"
									name="name"
									value={formData.name}
									onChange={handleChange}
									placeholder="e.g. Fresh Organic Apples"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
							</div>{" "}
							{/* SKU */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									SKU{" "}
								</label>{" "}
								<input
									type="text"
									name="sku"
									value={formData.sku}
									onChange={handleChange}
									placeholder="e.g. FRU-001"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 uppercase outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
							</div>{" "}
							{/* CATEGORY */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Category ID{" "}
								</label>{" "}
								<input
									type="number"
									name="category_id"
									value={formData.category_id}
									onChange={handleChange}
									placeholder="e.g. 1"
									min="1"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
								<p className="mt-1.5 text-xs text-slate-400">
									{" "}
									Enter the ID of the product category.{" "}
								</p>{" "}
							</div>{" "}
							{/* UNIT */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Unit{" "}
								</label>{" "}
								<input
									type="text"
									name="unit"
									value={formData.unit}
									onChange={handleChange}
									placeholder="e.g. 1 kg, 1 litre, 1 piece"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
							</div>{" "}
						</div>{" "}
					</div>{" "}
					{/* ========================================= */} {/* PRICING */}{" "}
					{/* ========================================= */}{" "}
					<div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
						{" "}
						<div className="border-b border-slate-100 px-6 py-5">
							{" "}
							<div className="flex items-center gap-3">
								{" "}
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
									{" "}
									<Tag size={20} />{" "}
								</div>{" "}
								<div>
									{" "}
									<h3 className="font-bold text-slate-800"> Pricing </h3>{" "}
									<p className="text-xs text-slate-400">
										{" "}
										Set the product pricing information{" "}
									</p>{" "}
								</div>{" "}
							</div>{" "}
						</div>{" "}
						<div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-3">
							{" "}
							{/* PRICE */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Price{" "}
								</label>{" "}
								<div className="relative">
									{" "}
									<span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
										{" "}
										Rs.{" "}
									</span>{" "}
									<input
										type="number"
										name="price"
										value={formData.price}
										onChange={handleChange}
										placeholder="200"
										min="0"
										step="0.01"
										className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
									/>{" "}
								</div>{" "}
							</div>{" "}
							{/* OLD PRICE */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Old Price{" "}
								</label>{" "}
								<div className="relative">
									{" "}
									<span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
										{" "}
										Rs.{" "}
									</span>{" "}
									<input
										type="number"
										name="old_price"
										value={formData.old_price}
										onChange={handleChange}
										placeholder="230"
										min="0"
										step="0.01"
										className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
									/>{" "}
								</div>{" "}
							</div>{" "}
							{/* DISCOUNT */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Discount{" "}
								</label>{" "}
								<input
									type="text"
									name="discount"
									value={formData.value}
									onChange={handleChange}
									placeholder="e.g. 17% OFF"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
							</div>{" "}
						</div>{" "}
					</div>{" "}
					{/* ========================================= */} {/* INVENTORY */}{" "}
					{/* ========================================= */}{" "}
					<div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
						{" "}
						<div className="border-b border-slate-100 px-6 py-5">
							{" "}
							<div className="flex items-center gap-3">
								{" "}
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
									{" "}
									<Boxes size={20} />{" "}
								</div>{" "}
								<div>
									{" "}
									<h3 className="font-bold text-slate-800"> Inventory </h3>{" "}
									<p className="text-xs text-slate-400">
										{" "}
										Manage stock levels and reorder settings{" "}
									</p>{" "}
								</div>{" "}
							</div>{" "}
						</div>{" "}
						<div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
							{" "}
							{/* QUANTITY */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Quantity{" "}
								</label>{" "}
								<input
									type="number"
									name="quantity"
									value={formData.quantity}
									onChange={handleChange}
									placeholder="e.g. 50"
									min="0"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
							</div>{" "}
							{/* REORDER LEVEL */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Reorder Level{" "}
								</label>{" "}
								<input
									type="number"
									name="reorder_level"
									value={formData.reorder_level}
									onChange={handleChange}
									placeholder="e.g. 10"
									min="0"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
								<p className="mt-1.5 text-xs text-slate-400">
									{" "}
									Product will be considered low stock at or below this
									quantity.{" "}
								</p>{" "}
							</div>{" "}
						</div>{" "}
					</div>{" "}
					{/* ========================================= */}{" "}
					{/* PRODUCT DETAILS */}{" "}
					{/* ========================================= */}{" "}
					<div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
						{" "}
						<div className="border-b border-slate-100 px-6 py-5">
							{" "}
							<div className="flex items-center gap-3">
								{" "}
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600">
									{" "}
									<Star size={20} />{" "}
								</div>{" "}
								<div>
									{" "}
									<h3 className="font-bold text-slate-800">
										{" "}
										Product Details{" "}
									</h3>{" "}
									<p className="text-xs text-slate-400">
										{" "}
										Rating and customer review information{" "}
									</p>{" "}
								</div>{" "}
							</div>{" "}
						</div>{" "}
						<div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
							{" "}
							{/* RATING */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Rating{" "}
								</label>{" "}
								<input
									type="number"
									name="rating"
									value={formData.rating}
									onChange={handleChange}
									placeholder="e.g. 4.5"
									min="0"
									max="5"
									step="0.1"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
								<p className="mt-1.5 text-xs text-slate-400">
									{" "}
									Rating should be between 0 and 5.{" "}
								</p>{" "}
							</div>{" "}
							{/* REVIEWS */}{" "}
							<div>
								{" "}
								<label className="mb-2 block text-sm font-semibold text-slate-700">
									{" "}
									Reviews{" "}
								</label>{" "}
								<input
									type="number"
									name="reviews"
									value={formData.reviews}
									onChange={handleChange}
									placeholder="e.g. 130"
									min="0"
									className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
								/>{" "}
							</div>{" "}
						</div>{" "}
					</div>{" "}
					{/* ========================================= */} {/* IMAGE */}{" "}
					{/* ========================================= */}{" "}
					<div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
						{" "}
						<div className="border-b border-slate-100 px-6 py-5">
							{" "}
							<div className="flex items-center gap-3">
								{" "}
								<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
									{" "}
									<Image size={20} />{" "}
								</div>{" "}
								<div>
									{" "}
									<h3 className="font-bold text-slate-800">
										{" "}
										Product Image{" "}
									</h3>{" "}
									<p className="text-xs text-slate-400">
										{" "}
										Add the product image URL{" "}
									</p>{" "}
								</div>{" "}
							</div>{" "}
						</div>{" "}
						<div className="p-6">
							{" "}
							<label className="mb-2 block text-sm font-semibold text-slate-700">
								{" "}
								Image URL{" "}
							</label>{" "}
							<input
								type="url"
								name="image"
								value={formData.image}
								onChange={handleChange}
								placeholder="https://example.com/product-image.jpg"
								className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50"
							/>{" "}
							<p className="mt-2 text-xs text-slate-400">
								{" "}
								Paste a publicly accessible image URL.{" "}
							</p>{" "}
						</div>{" "}
					</div>{" "}
					{/* ========================================= */} {/* FORM ACTIONS */}{" "}
					{/* ========================================= */}{" "}
					<div className="flex items-center justify-end gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
						{" "}
						<Link
							to="/admin/products"
							className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
						>
							{" "}
							Cancel{" "}
						</Link>{" "}
						<button
							type="submit"
							className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
						>
							{" "}
							<Save size={18} /> Save Product{" "}
						</button>{" "}
					</div>{" "}
				</form>{" "}
			</main>{" "}
		</div>
	);
};
export default AddProduct;
