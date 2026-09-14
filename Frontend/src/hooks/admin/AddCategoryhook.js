import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const initialFormData = {
    name: "",
};

const AddCategoryHook = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState(initialFormData);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const addCategory = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                setError("Token expired. Please login again.");
                return;
            }

            const categoryData = {
                name: formData.name.trim(),
            };

            console.log("Category data:", categoryData);

            const response = await axios.post(
                "http://localhost:8000/api/categories/addcategory",
                categoryData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            console.log("Category added:", response.data);

            setSuccess("Category added successfully");

            setFormData(initialFormData);

            navigate("/admin/categories");

        } catch (error) {
            console.error(
                "Error adding category:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Failed to add category"
            );
        } finally {
            setLoading(false);
        }
    };

    return {
        formData,
        handleChange,
        addCategory,
        loading,
        error,
        success,
    };
};

export default AddCategoryHook;