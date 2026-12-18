import { Routes, Route, Outlet } from "react-router-dom";
// users
import LoginPage from "./pages/users/LoginPage";
import SignupPage from "./pages/users/SignupPage";
import Home from "./pages/users/Home";
import AccountPage from "./pages/users/AccountPage";
import CartPage from "./pages/users/CartPage";
import OrdersPage from "./pages/users/OrdersPage";
import ProductsPage from "./pages/users/ProductPage";
//admins
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrderPage from "./pages/admin/AdminOrderPage";
import AdminCategories from "./pages/admin/AdminCategory";
import AddCategory from "./components/admin/AddCategory";
import AdminNotifications from "./pages/admin/AdminNotifications";
//seller
import SellerLoginPage from "./pages/seller/SellerLoginPage";
import SellerDashboard from "./pages/seller/SellerDashboard";
import SellerProduct from "./pages/seller/SellerProduct";
import AddSellerProduct from "./components/seller/AddSellerProduct";
import SellerSignupPage from "./pages/seller/SellerSignupPage";
//protected route
import ProtectedRoute from "./components/common/ProtectedRoute";

import { CartProvider } from "./context/CartContext";
const App = () => {
	return (
		<Routes>
			{/* ---------- Public ---------- */}
			<Route path="/" element={<LoginPage />} />
			<Route path="/signup" element={<SignupPage />} />
			<Route path="/admin/login" element={<AdminLoginPage />} />
			<Route path="/seller/login" element={<SellerLoginPage />} />
			<Route path="/seller/signup" element={<SellerSignupPage />} />

			{/* ---------- User (customer) ---------- */}
			<Route element={<ProtectedRoute allowedRole="user" redirectTo="/" />}>
				<Route
					element={
						<CartProvider>
							<Outlet />
						</CartProvider>
					}
				>
					<Route path="/homepage" element={<Home />} />
					<Route path="/cart" element={<CartPage />} />
					<Route path="/orders" element={<OrdersPage />} />
					<Route path="/accountpage" element={<AccountPage />} />
					<Route path="/products" element={<ProductsPage />} />
				</Route>
			</Route>

			{/* ---------- Admin ---------- */}
			<Route
				element={
					<ProtectedRoute allowedRole="admin" redirectTo="/admin/login" />
				}
			>
				<Route path="/admin/dashboard" element={<AdminDashboard />} />
				<Route path="/admin/products" element={<AdminProducts />} />
				<Route path="/admin/orders" element={<AdminOrderPage />} />
				<Route path="/admin/categories" element={<AdminCategories />} />
				<Route path="/admin/addcategory" element={<AddCategory />} />
				<Route path="/admin/notifications" element={<AdminNotifications />} />
			</Route>

			{/* ---------- Seller ---------- */}
			<Route
				element={
					<ProtectedRoute allowedRole="seller" redirectTo="/seller/login" />
				}
			>
				<Route path="/seller/dashboard" element={<SellerDashboard />} />
				<Route path="/seller/products" element={<SellerProduct />} />
				<Route path="/seller/add-product" element={<AddSellerProduct />} />
			</Route>
		</Routes>
	);
};

export default App;
