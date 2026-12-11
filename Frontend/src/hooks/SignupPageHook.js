import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// Matches the users table: name, email, phone_number, password_hash (role defaults to 'user')
const initialFormData = {
	name: "",
	email: "",
	phone_number: "",
	password: "",
	confirmPassword: "",
};

const SignupPageHook = () => {
	const navigate = useNavigate();

	const [formData, setFormData] = useState(initialFormData);
	const [agreed, setAgreed] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState("");

	const togglePassword = () => setShowPassword((prev) => !prev);
	const toggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);
	const toggleAgreed = () => setAgreed((prev) => !prev);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
		setError("");
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setSuccess("");

		// Same rules as the backend Joi schema, checked early for faster feedback
		if (!/^[0-9]{10}$/.test(formData.phone_number.trim())) {
			setError("Phone number must be exactly 10 digits");
			return;
		}

		if (formData.password !== formData.confirmPassword) {
			setError("Passwords do not match");
			return;
		}

		if (!agreed) {
			setError("Please accept the terms of service");
			return;
		}

		setLoading(true);

		try {
			// Only send the fields the Joi schema allows; extra keys are rejected
			await axios.post("http://localhost:8000/api/auth/signup", {
				name: formData.name.trim(),
				email: formData.email.trim(),
				phone_number: formData.phone_number.trim(),
				password: formData.password,
				confirmPassword: formData.confirmPassword,
			});

			setSuccess("Account created. Redirecting to sign in...");
			setFormData(initialFormData);
			setAgreed(false);

			setTimeout(() => navigate("/"), 1500);
		} catch (err) {
			console.error("Signup failed:", err.response?.data || err.message);
			setError(err.response?.data?.message || "Could not create your account.");
		} finally {
			setLoading(false);
		}
	};

	return {
		formData,
		agreed,
		showPassword,
		showConfirmPassword,
		loading,
		error,
		success,
		togglePassword,
		toggleConfirmPassword,
		toggleAgreed,
		handleChange,
		handleSubmit,
	};
};

export default SignupPageHook;