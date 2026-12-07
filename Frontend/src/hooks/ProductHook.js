import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const ProductHook = (endpoint = "allproduct") => {
    const [product, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProduct = useCallback(async () => {
        try {
            const response = await axios.get(
                `http://localhost:8000/api/product/${endpoint}`
            );

            setProduct(response.data.data);
        } catch (error) {
            console.error("Error fetching product data", error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }, [endpoint]);

    useEffect(() => {
        fetchProduct();
    }, [fetchProduct]);

    return {
        product,
        loading,
        error,
        fetchProduct
    };
};

export default ProductHook;