const express = require("express");
const cookieParser = require("cookie-parser");
const authcontroller = require("../controller/auth.controller");
const router = express.Router();
const app = express();
app.use(express.json());

 
//user auth API routes
router.post("/register", authcontroller.registerUser);
router.post("/login", authcontroller.loginUser);


//food partner auth API routes
router.post("/foodpartner/register", authcontroller.registerFoodPartner);
router.post("/foodpartner/login", authcontroller.loginFoodPartner);
router.post("/foodpartner/logout", authcontroller.logoutFoodPartner);

module.exports = router;

