import { useState, useEffect } from "react";
import axios from "axios";

const SellerDashboardHook = () => {
	const [data, setData] = useState({ stats: null, recent_products: [] });
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		axios
			.get("http://localhost:8000/api/seller/stats", {
				headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
			})
			.then((res) => setData(res.data.data))
			.catch((err) => setError(err.response?.data?.message || err.message))
			.finally(() => setLoading(false));
	}, []);

	return { ...data, loading, error };
};

export default SellerDashboardHook;