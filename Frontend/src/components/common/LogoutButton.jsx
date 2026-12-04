// components/common/LogoutButton.jsx
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

const LogoutButton = ({ redirectTo = "/", className = "" }) => {
	const navigate = useNavigate();

	const handleLogout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		localStorage.removeItem("seller");
		localStorage.removeItem("admin");
		navigate(redirectTo, { replace: true });
	};

	return (
		<button type="button" onClick={handleLogout} className={className}>
			<LogOut size={19} /> Logout
		</button>
	);
};

export default LogoutButton;