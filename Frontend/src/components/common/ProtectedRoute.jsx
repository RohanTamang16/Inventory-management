import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import axios from "axios";

const ProtectedRoute = ({ allowedRole, redirectTo = "/" }) => {
	const location = useLocation();

	// No token at all → denied immediately, no request needed
	const [status, setStatus] = useState(() =>
		localStorage.getItem("token") ? "checking" : "denied",
	);

	useEffect(() => {
		const token = localStorage.getItem("token");
		if (!token) return;

		let cancelled = false;

		axios
			.get("http://localhost:8000/api/auth/me", {
				headers: { Authorization: `Bearer ${token}` },
			})
			.then((res) => {
				const role = res.data?.data?.role;
				if (cancelled) return;
				setStatus(!allowedRole || role === allowedRole ? "ok" : "denied");
			})
			.catch((err) => {
				// Invalid / forged / expired token → clear everything
				if ([401, 403].includes(err.response?.status)) {
					["token", "user", "seller", "admin"].forEach((k) =>
						localStorage.removeItem(k),
					);
				}
				if (!cancelled) setStatus("denied");
			});

		return () => {
			cancelled = true;
		};
	}, [allowedRole]);

	if (status === "checking") {
		return (
			<div className="flex min-h-screen items-center justify-center bg-slate-50">
				<div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
			</div>
		);
	}

	if (status === "denied") {
		return <Navigate to={redirectTo} replace state={{ from: location }} />;
	}

	return <Outlet />;
};

export default ProtectedRoute;