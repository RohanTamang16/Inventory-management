import {Routes, Route} from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import Home from './pages/Home'
import AccountPage from './pages/AccountPage'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<LoginPage />} />
      <Route path='/signup' element={<SignupPage />} />
      <Route path = '/homepage' element ={<Home />} />
      <Route path='/accountpage' element={<AccountPage />} />
    </Routes>
  )
}

export default App