import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API = "http://localhost:8000/api/categories";

const authHeaders = () => ({
	headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

const AdminCategoriesHook = () => {
	const [categories, setCategories] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const fetchCategories = useCallback(async () => {
		try {
			const res = await axios.get(`${API}/getcategory`, authHeaders());
			setCategories(res.data.data || []);
			setError("");
		} catch (err) {
			setError(err.response?.data?.message || err.message);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchCategories();
	}, [fetchCategories]);

	// Both resolve to { ok, message } so the page can show errors
	const renameCategory = async (id, name) => {
		try {
			await axios.patch(`${API}/${id}`, { name }, authHeaders());
			await fetchCategories();
			return { ok: true };
		} catch (err) {
			return {
				ok: false,
				message: err.response?.data?.message || "Could not rename the category",
			};
		}
	};

	const deleteCategory = async (id) => {
		try {
			await axios.delete(`${API}/${id}`, authHeaders());
			await fetchCategories();
			return { ok: true };
		} catch (err) {
			return {
				ok: false,
				message: err.response?.data?.message || "Could not delete the category",
			};
		}
	};

	return { categories, loading, error, renameCategory, deleteCategory };
};

export default AdminCategoriesHook;