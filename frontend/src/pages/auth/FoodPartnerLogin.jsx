import '../../styles/auth-shared.css'
import AuthLayout from './AuthLayout.jsx'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function FoodPartnerLogin() {
  const navigate = useNavigate();

  const handlefoopartnerlogin = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/foodpartner/login",
        data,
        { withCredentials: true },
      );
      console.log(response.data);

      navigate("/food-partner/profile");
    } catch (error) {
      console.error("Login error:", error);
    }
  }
  return (
    <AuthLayout
      audience="partner"
      eyebrow="YOUR RESTAURANT, YOUR WAY"
      title="Welcome back, partner"
      description="Sign in to keep your restaurant moving."
      sideTitle="Good food deserves to travel."
      sideDescription="Bring your menu to the people who will love it."
      alternateText="New to Zomato for Business?"
      alternateLink="List your restaurant"
      alternatePath="/food-partner/register"
    >
      <form className="auth-fields" onSubmit={handlefoopartnerlogin}>
        <label className="field">
          <span>Business email</span>
          <input
            type="email"
            name="email"
            placeholder="you@yourrestaurant.com"
            autoComplete="email"
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            autoComplete="current-password"
          />
        </label>

        <div className="form-meta">
          <label className="remember-option">
            <input type="checkbox" />
            <span>Remember me</span>
          </label>
          <a href="#forgot-password">Forgot password?</a>
        </div>

        <button className="auth-submit" type="submit">Sign in to partner hub</button>
      </form>
    </AuthLayout>
  )
}

export default FoodPartnerLogin
