import { useState } from "react";
import axios from "axios";

const initialFormData = {
    name: '',
    sku : '',
    category_id : '',
    price : '',
    old_price : '',
    unit : '',
    rating : '',
    reviews: '',
    discount : '',
    image : '',
    quantity : '',
    reorder_level : '',
}

const AddProductHook = () =>{
    const [formData, setFormData] = useState(initialFormData)

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const handleChange = (e) =>{
        const { name, value} = e.target;
        
        setFormData((prev) =>({
            ...prev,
            [name] : value,
        }))
    }

    const addProduct = async (e) =>{
        e.preventDefault()
        setLoading(true)
        setError('')
        setSuccess('');

        try {
            const token = localStorage.getItem('token')

            if(!token) {
                setError("Token expires please log in again")
                return;
            }

              const productData = {
                ...formData,
                category_id: Number(formData.category_id),
                price: Number(formData.price),
                old_price: Number(formData.old_price),
                rating: Number(formData.rating),
                reviews: Number(formData.reviews),
                quantity: Number(formData.quantity),
                reorder_level: Number(formData.reorder_level),
            };

            console.log("product data: ", productData)

            const response = await axios.post(
                "http://localhost:8000/api/product/addproduct",
                productData,
                {
                    headers:{
                        Authorization: `Bearer ${token}`,
                        "Content-Type" : "application/json"
                    },
                }
            )
            console.log("Product added : ", response.data)

            setSuccess("Product added successfully")

            setFormData(initialFormData)
        } catch (error) {
            console.error(
                "Error adding product:",
                error.response?.data || error.message
            );

            setError(
                error.response?.data?.message ||
                "Failed to add product"
            );
        } finally{
            setLoading(false)
        }
    }
      return {
        formData,
        setFormData,
        handleChange,
        addProduct,
        loading,
        error,
        success,
    };
}

export default AddProductHook