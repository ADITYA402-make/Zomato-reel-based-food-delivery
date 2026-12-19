import  '../../styles/auth-shared.css'
import AuthLayout from './AuthLayout.jsx'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'


const UserLogin = () => {
  const navigate = useNavigate()//ye chij hamesha event handler ke top pe / ya bahr define hogi

  const handlesubmit = async(e) => {
    e.preventDefault()

    const email = e.target.email.value
    const password = e.target.password.value

    try {
      await axios.post('http://localhost:3000/api/auth/login', {
        email,
        password
      }, { withCredentials: true })

      navigate('/')//redirect to the home route
    } catch (error) {
      console.error('Login failed:', error.response?.data?.message || error.message)
    }
  }
  return (
    <AuthLayout
      audience="user"
      eyebrow="GOOD TO HAVE YOU BACK"
      title="Welcome back"
      description="Sign in to pick up where your next great meal begins."
      sideTitle="Make room for something delicious."
      sideDescription="Discover local favourites and have them brought to you."
      alternateText="New to Zomato?"
      alternateLink="Create an account"
      alternatePath="/user/register"
    >
      <form className="auth-fields" onSubmit={handlesubmit}>
        <label className="field">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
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

        <button className="auth-submit" type="submit">Sign in</button>
      </form>
    </AuthLayout>
  )
}

export default UserLogin
