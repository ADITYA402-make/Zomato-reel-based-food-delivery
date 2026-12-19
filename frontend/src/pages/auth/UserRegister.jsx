import '../../styles/auth-shared.css'
import AuthLayout from './AuthLayout.jsx'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const UserRegister = () => {
  const navigate = useNavigate()
  const handleRegister = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.target)
    const data = Object.fromEntries(formData.entries())
    try {
      const response = await axios.post('http://localhost:3000/api/auth/register',
        data,
        { withCredentials: true })
      console.log(response.data)

      navigate("/")
    } catch (error) {
      console.error('Registration error:', error)
    }
  }

  return (
    <AuthLayout
      audience="user"
      eyebrow="YOUR NEXT FAVOURITE IS CLOSE"
      title="Create your account"
      description="A little closer to the food you love."
      sideTitle="Make room for something delicious."
      sideDescription="Discover local favourites and have them brought to you."
      alternateText="Already have an account?"
      alternateLink="Sign in"
      alternatePath="/user/login"
    >
      <form className="auth-fields" onSubmit={handleRegister}>
        <label className="field">
          <span>Your name</span>
          <input
            type="text"
            name="name"
            placeholder="How should we address you?"
            autoComplete="name"
          />
        </label>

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
            placeholder="Create a password"
            autoComplete="new-password"
          />
        </label>

        <button className="auth-submit" type="submit" >Create account</button>
      </form>
    </AuthLayout>
  )
}

export default UserRegister
