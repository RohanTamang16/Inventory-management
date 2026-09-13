import { useState, useEffect } from "react";
import axios from "axios";

const ProductHook = () => {
    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProduct = async () => {
        try {
            const response = await axios.get(
                "http://localhost:8000/api/product/allproduct"
            );

            console.log(response.data);

            setProduct(response.data.data);
        } catch (error) {
            console.error("Error fetching product data", error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProduct();
    }, []);

    return {
        product,
        loading,
        error,
        fetchProduct
    };
};

export default ProductHook;