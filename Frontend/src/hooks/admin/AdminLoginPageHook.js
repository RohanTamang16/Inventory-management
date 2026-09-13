import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLoginPageHook = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const togglePassword = () => {
        setShowPassword((previous) => !previous);
    };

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

        console.log("FULL LOGIN RESPONSE:", response.data);
        navigate('/admin/dashboard')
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