import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLoginPageHook = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const togglePassword = () => {
        setShowPassword((previous) => !previous);
    };

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:8000/api/admin/login",
                formData
            );

            console.log("Login successful:", response.data);

            // Store admin user
            localStorage.setItem(
                "admin",
                JSON.stringify(response.data.user)
            );

            // Store JWT token
            localStorage.setItem(
                "token",
                response.data.token
            );

            // Go to admin dashboard
            navigate("/admin/dashboard");

        } catch (error) {
            console.error(
                "Login failed:",
                error.response?.data || error.message
            );
        }
    };

    return {
        formData,
        showPassword,
        togglePassword,
        handleChange,
        handleSubmit,
    };
};

export default AdminLoginPageHook;