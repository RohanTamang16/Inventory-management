import { useState, useEffect } from "react";
import axios from "axios";

const AdminDashboardHook = () => {
	const [data, setData] = useState({
		stats: null,
		recent_orders: [],
		stock_alerts: [],
	});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		axios
			.get("http://localhost:8000/api/admin/stats", {
				headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
			})
			.then((res) => setData(res.data.data))
			.catch((err) => setError(err.response?.data?.message || err.message))
			.finally(() => setLoading(false));
	}, []);

	return { ...data, loading, error };
};

export default AdminDashboardHook;