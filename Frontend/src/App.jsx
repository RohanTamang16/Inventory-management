import {Routes, Route} from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import Home from './pages/Home'
import AccountPage from './pages/AccountPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AddProduct from './components/admin/AddProduct'
import AdminOrderPage from './pages/admin/AdminOrderPage'
import AdminCategories from './pages/admin/AdminCategory'
import AddCategory from './components/admin/AddCategory'
import SellerLoginPage from './pages/seller/SellerLoginPage'
import SellerDashboard from './pages/seller/SellerDashboard'
import SellerProduct from './pages/seller/SellerProduct'
import AddSellerProduct from './components/seller/AddSellerProduct'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<LoginPage />} />
      <Route path='/signup' element={<SignupPage />} />
      <Route path = '/homepage' element ={<Home />} />
      <Route path='/accountpage' element={<AccountPage />} />
      <Route path='/admin/login' element={<AdminLoginPage />} />
      <Route path='/admin/dashboard' element={<AdminDashboard />} />
      <Route path='/admin/products' element={<AdminProducts />} />
      <Route path='/admin/products/add' element={<AddProduct />} />
      <Route path='/admin/orders' element={<AdminOrderPage />} />
      <Route path='/admin/categories' element={<AdminCategories  />} />
      <Route path='/admin/addcategory' element={<AddCategory  />} />
     {/* Seller route */}
      <Route path='/seller/login' element={<SellerLoginPage  />} />
      <Route path='/seller/dashboard' element={<SellerDashboard  />} />
      <Route path='/seller/products' element={<SellerProduct  />} />
      <Route path='/seller/add-product' element={<AddSellerProduct  />} />
    </Routes>
  )
}

export default App