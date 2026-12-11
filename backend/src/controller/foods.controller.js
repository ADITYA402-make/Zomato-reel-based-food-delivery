const foodmodel = require('../models/food.model');


async function createFood(req, res) {
    console.log(req.foodpartner);
     console.log("next line");
    console.log(req.body);
    console.log(req.file);
    res.send("Food created successfully");
}


module.exports = {
    createFood,
}