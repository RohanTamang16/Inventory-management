import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const initialFormData = {
	name: "",
	email: "",
	phone_number: "",
	password: "",
	confirmPassword: "",
};

const SellerSignupPageHook = () => {
	const navigate = useNavigate();

	const [formData, setFormData] = useState(initialFormData);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	const togglePassword = () => setShowPassword((prev) => !prev);
	const toggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

	const handleChange = (e) => {
		const { name, value } = e.target;

		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));

		setError("");
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		setError("");
		setSuccess("");

		// quick checks before calling the server
		if (formData.password !== formData.confirmPassword) {
			setError("Passwords do not match");
			return;
		}

		setLoading(true);

		try {
			await axios.post("http://localhost:8000/api/seller/signup", {
				name: formData.name.trim(),
				email: formData.email.trim(),
				phone_number: formData.phone_number.trim(),
				password: formData.password,
				confirmPassword: formData.confirmPassword,
			});

			setSuccess("Seller account created. Redirecting to sign in...");
			setFormData(initialFormData);

			setTimeout(() => {
				navigate("/seller/login");
			}, 1500);
		} catch (err) {
			console.error("Seller signup failed:", err.response?.data || err.message);

			setError(
				err.response?.data?.message || "Could not create the seller account.",
			);
		} finally {
			setLoading(false);
		}
	};

	return {
		formData,
		showPassword,
		showConfirmPassword,
		loading,
		error,
		success,
		togglePassword,
		toggleConfirmPassword,
		handleChange,
		handleSubmit,
	};
};

export default SellerSignupPageHook;