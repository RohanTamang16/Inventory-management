import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const LoginPageHook = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(prev => !prev);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:8000/api/auth/login",
        formData,
      );
      localStorage.setItem("user", JSON.stringify(response.data.data.user));
      localStorage.setItem("token", response.data.data.token);
      console.log("Login Successfull", response.data);
      navigate("/homepage");
    } catch (error) {
      console.error("Login Failed", error.response?.data || error.message);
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
export default LoginPageHook;
