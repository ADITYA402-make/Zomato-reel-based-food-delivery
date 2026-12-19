const express = require('express')
const cookieParser = require("cookie-parser");
const foodpartnercontroller = require('../controller/food-partner.controller')
const  authfoodpartnermidleware  = require('../middleware/auth.middleware')
const router = express.Router();
const app = express();
app.use(express.json());

// router.get('/me', authfoodpartnermidleware, async (req, res) => {
//   try {
//     const foods = await foodModel.find({ foodPartner: req.foodpartner._id })
//     res.json({ foodPartner: req.foodpartner, foods })
//   } catch (error) {
//     res.status(500).json({ message: 'Unable to load partner profile' })
//   }
// })

router.get("/:id",authfoodpartnermidleware.authusermiddleware,foodpartnercontroller.getfoodpartnerbyid)

module.exports = router;