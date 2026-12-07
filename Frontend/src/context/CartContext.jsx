import { createContext, useCallback, useContext, useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8000/api/cart";

const emptyCart = { items: [], total_items: 0, subtotal: 0 };

const authHeaders = () => ({
	headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
});

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
	const [cart, setCart] = useState(emptyCart);
	const [loading, setLoading] = useState(true);

	const refreshCart = useCallback(async () => {
		try {
			const res = await axios.get(API, authHeaders());
			setCart(res.data.data);
		} catch (err) {
			console.error("Failed to load cart:", err.response?.data || err.message);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		refreshCart();
	}, [refreshCart]);

	// Runs a cart request and stores the updated cart the server sends back.
	// Always resolves to { ok, message } so the UI can show errors.
	const run = async (request) => {
		try {
			const res = await request();
			setCart(res.data.data);
			return { ok: true };
		} catch (err) {
			return {
				ok: false,
				message: err.response?.data?.message || "Something went wrong",
			};
		}
	};

	const addToCart = (productId, quantity = 1) =>
		run(() =>
			axios.post(API, { product_id: productId, quantity }, authHeaders()),
		);

	const updateQuantity = (productId, quantity) =>
		run(() => axios.patch(`${API}/${productId}`, { quantity }, authHeaders()));

	const removeItem = (productId) =>
		run(() => axios.delete(`${API}/${productId}`, authHeaders()));

	const clearCart = () => run(() => axios.delete(API, authHeaders()));

	const value = {
		items: cart.items,
		totalItems: cart.total_items,
		subtotal: cart.subtotal,
		loading,
		refreshCart,
		addToCart,
		updateQuantity,
		removeItem,
		clearCart,
	};

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
	const context = useContext(CartContext);

	if (!context) {
		throw new Error("useCart must be used inside <CartProvider>");
	}

	return context;
};