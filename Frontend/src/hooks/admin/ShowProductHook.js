// hooks/ProductHook.js
import { useState, useEffect } from "react";

const ShowProductHook = () => {
	const [product, setProduct] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const token = localStorage.getItem("token"); // adjust to your auth storage
				const res = await fetch("http://localhost:8000/api/product/allproduct", {
					headers: {
						Authorization: `Bearer ${token}`,
					},
				});
				const data = await res.json();

				if (!res.ok) {
					throw new Error(data.message || "Failed to fetch products");
				}

				setProduct(data.data || []);
			} catch (err) {
				console.error("Error fetching products:", err);
				setError(err.message || "Something went wrong");
			} finally {
				setLoading(false);
			}
		};

		fetchProducts();
	}, []);

	return { product, loading, error };
};

export default ShowProductHook;