const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      unique: true,
    },
  },
  {
    timestamps: true,
    //this timestamps will automatically add createdAt and updatedAt fields to the schema, which can be useful for tracking when a user was created or last updated.
  },
);

const usermodel = mongoose.model("User", userSchema);

module.exports = usermodel; 