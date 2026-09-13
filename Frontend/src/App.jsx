import {Routes, Route} from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import Home from './pages/Home'
import AccountPage from './pages/AccountPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminProducts from './pages/admin/AdminProducts'
import AddProduct from './components/admin/AddProduct'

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
    </Routes>
  )
}

export default App