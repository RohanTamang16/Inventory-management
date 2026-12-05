import { Routes, Route } from "react-router-dom";
// users 
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Home from "./pages/Home";
import AccountPage from "./pages/AccountPage";
//admins
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrderPage from "./pages/admin/AdminOrderPage";
import AdminCategories from "./pages/admin/AdminCategory";
import AddCategory from "./components/admin/AddCategory";
//seller
import SellerLoginPage from "./pages/seller/SellerLoginPage";
import SellerDashboard from "./pages/seller/SellerDashboard";
import SellerProduct from "./pages/seller/SellerProduct";
import AddSellerProduct from "./components/seller/AddSellerProduct";
import SellerSignupPage from "./pages/seller/SellerSignupPage";
//protected route
import ProtectedRoute from "./components/common/ProtectedRoute";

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
				<Route path="/homepage" element={<Home />} />
				<Route path="/accountpage" element={<AccountPage />} />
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
