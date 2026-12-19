const foodPartnerModel = require('../models/foodpartner.model')
const foodModel = require('../models/food.model');
const foodpartnermodel = require('../models/foodpartner.model');

async function getfoodpartnerbyid(req,res){
    const foodpartnerid = req.params.id

    const foodpartner = await foodpartnermodel.findById(foodpartnerid)

    if(!foodpartner){
        return res.status(404).json({Message: "foodpartner did not found"})
    }

    const foodItems = await foodModel.find({ foodPartner: foodpartnerid })

    res.status(200).json({
        message : "food partner retreived successfully",
        foodpartner: { ...foodpartner.toObject(), foodItems }
    })

}

module.exports ={
getfoodpartnerbyid
} 