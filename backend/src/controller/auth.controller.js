const usermodel = require("../models/user.models");
const foodpartnermodel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

//user authentication controller functions
async function registerUser(req, res) {
  const { name, email, password } = req.body;
  //ye line humne request body se name , email , password ko destructure
  //kiya hai taki hum unhe easily use kar sakein.
  //isme req.body browser se aane wale data ko represent karta hai aur usme se data
  //ko kuch ese store karta he --->const name = req.body.name;
  //const email = req.body.email;
  //const password = req.body.password;
  //destructuring me variable name aur object key same hone chahiye
  //agr name badalna ho to hum kuch ese kar sakte hai --->
  //const { name: username, email: useremail, password: userpassword } = req.body;
  const isuseralreadyexist = await usermodel.findOne({ email });

  if (isuseralreadyexist) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedpassword = await bcrypt.hash(password, 10);
  const user = await usermodel.create({
    name,
    email,
    password: hashedpassword,
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

  res.cookie("token", token);
  //above we have stored the token with the name "token" in the cookie of the
  //browser so that we can use it later for authentication and authorization purposes.

  res.status(201).json({
    message: "User registered successfully",
    user: {
      user_id: user._id,
      name: user.name,
      email: user.email,
      //we dont send password in the response because it is sensitive
      //information and should not be exposed to the client.
    },
    token,
  });
}

async function loginUser(req, res) {
  const { email, password } = req.body;

  const user = await usermodel.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "invalid email or password" });
  }

  const ispasswordvalid = await bcrypt.compare(password, user.password);
  //yha password to ek req.body se aya hua hai aur user.password to database se
  //is line ki help se nikala he const user = await usermodel.findOne({ email });

  if (!ispasswordvalid) {
    return res.status(400).json({ message: "invalid email or password" });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  
  res.cookie("token", token);

  res.status(200).json({
    message: "User logged in successfully",
    user: {
      user_id: user._id,
      name: user.name,
      email: user.email,
      //we dont send password in the response because it is sensitive
      //information and should not be exposed to the client.
    },
    token,
  });
}

async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({ message: "User logged out successfully" });
  //yha clearCookie function ka use karke humne browser ke cookie me se "token"
  //ko remove kar diya he taki user logout ho jaye.
}




//food partner authentication controller functions
async function registerFoodPartner(req, res) {
  const { name, email, password, contactName, phone, address } = req.body;

  const isaccountalreadyexist = await foodpartnermodel.findOne({ email });

  if (isaccountalreadyexist) {
    return res
      .status(400)
      .json({ message: "Food Partner account already exists" });
  }

  const hashedpassword = await bcrypt.hash(password, 10);

  const foodpartner = await foodpartnermodel.create({
    storename,
    email,
    password: hashedpassword,
    contactName,
    phone,
    address,
  });

  const token = jwt.sign({ id: foodpartner._id }, process.env.JWT_SECRET);

  res.cookie("token", token);

  res.status(201).json({
    message: "Food Partner registered successfully",
    foodpartner: {
      foodpartner_id: foodpartner._id,
      storename: foodpartner.storename,

      email: foodpartner.email,
      phone: foodpartner.phone,
      contactName: foodpartner.contactName,
      address: foodpartner.address,
    },
    token,
  });
}

async function loginFoodPartner(req, res) {
  const { email, password } = req.body;

  const foodpartner = await foodpartnermodel.findOne({ email });

  if (!foodpartner) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  const ispasswordvalid = await bcrypt.compare(password, foodpartner.password);

  if (!ispasswordvalid) {
    return res.status(400).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign({ id: foodpartner._id }, process.env.JWT_SECRET);

  res.cookie("token", token);

  res.status(200).json({
    message: "Food Partner logged in successfully",
    foodpartner: {
      foodpartner_id: foodpartner._id,
      name: foodpartner.name,
      email: foodpartner.email,
      phone: foodpartner.phone,
      contactName: foodpartner.contactName,
      address: foodpartner.address,
    },
    token,
  });
}

async function logoutFoodPartner(req, res) {
  res.clearCookie("token");
  res.status(200).json({ message: "Food Partner logged out successfully" });
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner,
};
//here we do not write simple "module.exports = registerUser;" because we may have
//multiple functions in this file in future and we want to export all of them(
// like = login , signup , logout , delete).
//if we simply write "module.exports = registerUser;" then we can only export this function and not the others.
