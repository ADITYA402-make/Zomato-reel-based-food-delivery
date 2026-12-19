const foodmodel = require('../models/food.model');
const storageservice = require('../services/storage.services');
const {v4: uuidv4} = require('uuid');

async function createFood(req, res) {

    if (!req.file) {
        return res.status(400).json({ message: 'Video file is required (form-data key: "video")' });
    }

    const fileuploadresult = await storageservice.uploadFile(req.file.buffer, uuidv4());

    const fooditem = await foodmodel.create({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        
        foodPartner: req.foodpartner._id,
        video: fileuploadresult.url,
    });
    res.status(201).json({
        message: 'Food item created successfully',
        fooditem: fooditem,
    });
}

async function getAllFoods(req, res) {
    const foods = await foodmodel.find();
    res.status(200).json({
        message: 'Food items retrieved successfully',
        foods: foods,
    });
}

module.exports = {
    createFood,
    getAllFoods,
}