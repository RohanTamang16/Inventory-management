import { useState, useEffect } from "react";
import axios from "axios";

const MyOrdersHook = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		axios
			.get("http://localhost:8000/api/orders", {
				headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
			})
			.then((res) => setOrders(res.data.data || []))
			.catch((err) => setError(err.response?.data?.message || err.message))
			.finally(() => setLoading(false));
	}, []);

	return { orders, loading, error };
};

export default MyOrdersHook;