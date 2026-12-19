const foodpartnermodel = require("../models/foodpartner.model");
const usermodel = require("../models/user.models");
const jwt = require("jsonwebtoken");

async function authfoodpartnermidleware(req, res, next) {
  const token = req.cookies.token;
  //req.cookies.token is used to access the token stored in the cookies of the request. It retrieves the value of the "token"
  //cookie from the incoming request. This token is typically a JSON Web Token (JWT) that is used for authentication and authorization purposes.

    if (!token) {
        return res.status(401).json
        ({ message: "please login first" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        //jwt.verify(token, process.env.JWT_SECRET) is used to verify the authenticity and integrity of a JSON Web Token (JWT)
        //using a secret key. It checks if the token is valid and has not been tampered with. If the token is valid, it decodes
        //the information stored in it like here in jwt token we store the user ID and returns it as an object. If the token is
        //invalid or expired, it throws an error.

        const foodpartner = await foodpartnermodel.findById(decoded.id);
         
        req.foodpartner = foodpartner;
        //yha req ki body me koi foodpartner name ki koi bhi property nahi hoti he , humne yha req.foodpartner ki help se 
        //foodpartner nam ki property ko req ki body me add kar diya he aur usme foodpartner ki value store kari he taki hum 
        //isko aage ke middleware me use kar sakein.
        next();
    }
    catch (error) {
        return res.status(401).json({ message: "invalid token" });
    }
}

async function authusermiddleware(req, res, next) {
  const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "please login first" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await usermodel.findById(decoded.id);
        req.user = user;
        next();
    }
    catch (error) {
        return res.status(401).json({ message: "invalid token" });
    }
}   

    module.exports = {
        authfoodpartnermidleware,
        authusermiddleware
    };