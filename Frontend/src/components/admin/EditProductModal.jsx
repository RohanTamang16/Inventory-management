import { useState } from "react";
import axios from "axios";
import { X, Check, Ban, Package } from "lucide-react";

const API_BASE = "http://localhost:8000/api/product";

/**
 * EditProductModal
 *
 * Opens when the admin clicks the Pencil icon for a product.
 * - "Accept" calls PATCH /:id/approve — sets the product's status to "approved" in the database.
 * - "Reject" calls PATCH /:id/reject — sets the product's status to "rejected" in the database.
 * A brand-new product's status defaults to "pending" until one of these runs.
 *
 * Props:
 * - product: the product object being reviewed (or null when closed)
 * - onClose: () => void — closes the modal without making any request
 * - refetch: () => void — the `fetchProduct` function from ProductHook; called after a
 *   successful approve/reject so the table re-loads the current data from the database
 */
const EditProductModal = ({ product, onClose, refetch }) => {
	const [saving, setSaving] = useState(null); // null | "approve" | "reject"
	const [error, setError] = useState(null);

	if (!product) return null;

	const authHeaders = () => {
		const token = localStorage.getItem("token"); // adjust key to wherever you store the JWT
		return { Authorization: `Bearer ${token}` };
	};

	const handleAccept = async () => {
		setSaving("approve");
		setError(null);
		try {
			await axios.patch(`${API_BASE}/${product.id}/approve`, {}, {
				headers: authHeaders(),
			});
			await refetch(); // pull the fresh, saved status from the database
			onClose();
		} catch (err) {
			setError(err.response?.data?.message || "Something went wrong while approving.");
		} finally {
			setSaving(null);
		}
	};

	const handleReject = async () => {
		setSaving("reject");
		setError(null);
		try {
			await axios.patch(`${API_BASE}/${product.id}/reject`, {}, {
				headers: authHeaders(),
			});
			await refetch();
			onClose();
		} catch (err) {
			setError(err.response?.data?.message || "Something went wrong while rejecting.");
		} finally {
			setSaving(null);
		}
	};

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4">
			<div className="w-full max-w-sm rounded-2xl bg-white shadow-xl">
				<div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
					<h2 className="text-lg font-bold text-slate-800">Review Product</h2>
					<button
						type="button"
						onClick={onClose}
						className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50"
					>
						<X size={18} />
					</button>
				</div>

				<div className="space-y-4 px-6 py-5">
					{error && (
						<p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
							{error}
						</p>
					)}

					<div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
						<div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white">
							{product.image ? (
								<img src={product.image} alt={product.name} className="h-full w-full object-cover" />
							) : (
								<Package size={20} className="text-slate-400" />
							)}
						</div>
						<div>
							<p className="text-sm font-semibold text-slate-800">{product.name}</p>
							<p className="mt-0.5 text-xs text-slate-400">
								SKU: {product.sku || "N/A"} · {product.category || "N/A"}
							</p>
						</div>
					</div>

					<p className="text-sm text-slate-500">
						Approve this product to make it visible in inventory, or reject it to keep it out of stock listings.
					</p>
				</div>

				<div className="flex items-center justify-end gap-3 border-t border-slate-100 px-6 py-4">
					<button
						type="button"
						onClick={handleReject}
						disabled={saving !== null}
						className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
					>
						<Ban size={16} /> {saving === "reject" ? "Rejecting..." : "Reject"}
					</button>
					<button
						type="button"
						onClick={handleAccept}
						disabled={saving !== null}
						className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
					>
						<Check size={16} /> {saving === "approve" ? "Approving..." : "Accept"}
					</button>
				</div>
			</div>
		</div>
	);
};

export default EditProductModal;