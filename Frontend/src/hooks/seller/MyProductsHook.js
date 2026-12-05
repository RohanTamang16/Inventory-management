import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const MyProductsHook = () => {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const fetchMyProducts = useCallback(async () => {
		try {
			const token = localStorage.getItem("token");
			const res = await axios.get(
				"http://localhost:8000/api/product/my-products",
				{ headers: { Authorization: `Bearer ${token}` } },
			);
			setProducts(res.data.data || []);
		} catch (err) {
			setError(err.response?.data?.message || err.message);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchMyProducts();
	}, [fetchMyProducts]);

	return { products, loading, error, refetch: fetchMyProducts };
};

export default MyProductsHook;