const express = require("express");
const foodcontroller = require("../controller/food.controller");
const router = express.Router();
const app = express();
app.use(express.json());



module.exports = router;