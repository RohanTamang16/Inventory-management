import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SellerLoginPageHook = () => {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const togglePassword = () => {
        setShowPassword((previous) => !previous);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await axios.post(
                "http://localhost:8000/api/seller/login",
                formData
            );

            console.log("Seller login successful:", response.data);

            const data = response.data.data || response.data;

            localStorage.setItem(
                "seller",
                JSON.stringify(data.seller)
            );

            localStorage.setItem(
                "token",
                data.token
            );

            navigate("/seller/dashboard");
        } catch (error) {
            console.error(
                "Seller login failed:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Invalid seller email or password."
            );
        } finally {
            setLoading(false);
        }
    };

    return {
        formData,
        showPassword,
        loading,
        error,
        togglePassword,
        handleChange,
        handleSubmit,
    };
};

export default SellerLoginPageHook;