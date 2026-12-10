const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    },
    description: {
        type: String,
        
    },
    price: {
        type: Number,
        required: true,
    },
    video: {
        type: String,
        required: true,
    },
    foodPartner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "FoodPartner",
        required: true,
    },
});

const foodmodel = mongoose.model("Food", foodSchema);

module.exports = foodmodel;
