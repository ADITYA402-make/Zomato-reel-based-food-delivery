import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UserRegister from '../pages/auth/UserRegister.jsx'
import UserLogin from '../pages/auth/UserLogin.jsx'
import FoodPartnerRegister from '../pages/auth/FoodPartnerRegister.jsx'
import FoodPartnerLogin from '../pages/auth/FoodPartnerLogin.jsx'
import Home from '../pages/general/Home.jsx'
import Createfood from '../pages/food-partner/create-foodpartner.jsx'
import Profile from '../pages/food-partner/profile.jsx'

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
        <Route path="/create-food" element = {<Createfood/>} />
        <Route path="/food-partner/profile" element={<Profile />} />
        <Route path="/food-partner/:id" element={<Profile />} />
       
      </Routes>
    </Router>
  )
}

export default AppRoutes