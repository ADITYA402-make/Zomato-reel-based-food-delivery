const express = require("express");
const foodcontroller = require("../controller/foods.controller");
const router = express.Router();
const authmiddleware = require("../middleware/auth.middleware");
const multer = require("multer");
const app = express();
app.use(express.json());

const upload = multer({
    storage: multer.memoryStorage(),
})
//const multer = require("multer");
//const upload = multer({
//    storage: multer.memoryStorage(),
//}) ----> ye itni lines of code to likhna hi padega multer ko use karne ke liye

router.post('/', authmiddleware.authfoodpartnermidleware,
     upload.single("video"), 
     foodcontroller.createFood);
//yha upload.single("video") ka use karke humne multer ko configure kiya he taki hum single video file ko upload kar sakein.
//ab yha esa jaruri nhi ki ham video file upload kar rhe hein to video hum likhenge hm iski jagah kuch bhi likh sakte hein 
//bas jo bhi likhenge uska name humare jo key name jiski value me file data ayega usse match karna chahiye , jaise file 
//model me dekho video name ka key he aur usme data file format me hi ayega , to yha humne video likha he taki multer ko pata 
//chal sake ki file data kaha se ayega.

router.get("/",authmiddleware.authusermiddleware, foodcontroller.getAllFoods);
module.exports = router;