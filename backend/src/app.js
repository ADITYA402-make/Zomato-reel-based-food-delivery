// made to create the server
const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
const authRoutes = require("./routes/auth.routes");
const foodRoutes = require("./routes/foods.routes");
const foodPartnerRoutes = require("./routes/food-partner.routes");
const cors = require("cors");
app.use(express.json());
app.use(cookieParser());
// this is a middleware that parses incoming JSON requests(jo data user readable format me hota he , ya 
// simple text jo hum website me dekhte he ) to javascript objects that can be understood
// and manipulated by the server. It allows the server to easily access and work
//  with the data sent in the request body, making it easier to handle API requests 
// and responses.      esa isliye karte he kyunki server is unable to understand 
//                     the simple JSON data , it can only understand the javascript objects.

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));
app.use("/api/auth", authRoutes);
//yha humne "/api/auth" ko prefix ke roop me use kiya he , isko use karna koi compulsory nahi he 
//but ye ek best practice he , isse humare routes organized rahenge aur easily identifiable rahenge.

app.use("/api/food", foodRoutes);
app.use("/api/food-partner/", foodPartnerRoutes);
app.get("/", (req, res) => {
  res.send("Hello World!");
});

module.exports = app;