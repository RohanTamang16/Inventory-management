import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const AdminNotificationsHook = () => {
	const [notifications, setNotifications] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const fetchNotifications = useCallback(async () => {
		try {
			const res = await axios.get(
				"http://localhost:8000/api/admin/notifications",
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`,
					},
				},
			);
			setNotifications(res.data.data || []);
			setError("");
		} catch (err) {
			setError(err.response?.data?.message || err.message);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchNotifications();
	}, [fetchNotifications]);

	return { notifications, loading, error, refetch: fetchNotifications };
};

export default AdminNotificationsHook;