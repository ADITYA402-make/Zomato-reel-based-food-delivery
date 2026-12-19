import "../../styles/auth-shared.css";
import AuthLayout from "./AuthLayout.jsx";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function FoodPartnerRegister() {
  const navigate = useNavigate();
  const handlefoopartnerregister = async (event) => {
    event.preventDefault();


    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/foodpartner/register",
        data,
        { withCredentials: true },
      );
      console.log(response.data);

      navigate("/food-partner/profile");
    } catch (error) {
      console.error("Registration error:", error);
    }
  };
  return (
    <AuthLayout
      audience="partner"
      eyebrow="GROW WITH ZOMATO"
      title="Bring your kitchen online"
      description="Connect with more people who are ready to order."
      sideTitle="Good food deserves to travel."
      sideDescription="Bring your menu to the people who will love it."
      alternateText="Already listed with us?"
      alternateLink="Sign in"
      alternatePath="/food-partner/login"
    >
      <form className="auth-fields" onSubmit={handlefoopartnerregister}>
        <label className="field">
          <span>Restaurant name</span>
          <input
            type="text"
            name="name"
            placeholder="e.g. The Sunday Table"
            autoComplete="organization"
          />
        </label>

        <label className="field">
          <span>Your name</span>
          <input
            type="text"
            name="contactName"
            placeholder="How should we address you?"
            autoComplete="name"
          />
        </label>

        <label className="field">
          <span>Phone</span>
          <input
            type="tel"
            name="phone"
            placeholder="Phone number"
            autoComplete="tel"
            maxLength={10}
          />
        </label>

        <label className="field">
          <span>Address</span>
          <input
            type="text"
            name="address"
            placeholder="Restaurant address"
            autoComplete="street-address"
          />
        </label>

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
            placeholder="Create a password"
            autoComplete="new-password"
          />
        </label>

        <button className="auth-submit" type="submit">
          Create partner account
        </button>
      </form>
    </AuthLayout>
  );
}

export default FoodPartnerRegister;
