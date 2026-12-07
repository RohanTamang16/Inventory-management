import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API = "http://localhost:8000/api/orders";

const authHeaders = () => ({
	headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

const AdminOrdersHook = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const fetchOrders = useCallback(async () => {
		try {
			const res = await axios.get(`${API}/admin/all`, authHeaders());
			setOrders(res.data.data || []);
			setError("");
		} catch (err) {
			setError(err.response?.data?.message || err.message);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchOrders();
	}, [fetchOrders]);

	// Resolves to { ok, message } so the page can show errors
	const updateStatus = async (orderId, status) => {
		try {
			await axios.patch(
				`${API}/admin/${orderId}/status`,
				{ status },
				authHeaders(),
			);
			await fetchOrders();
			return { ok: true };
		} catch (err) {
			return {
				ok: false,
				message: err.response?.data?.message || "Could not update the order",
			};
		}
	};

	return { orders, loading, error, refetch: fetchOrders, updateStatus };
};

export default AdminOrdersHook;