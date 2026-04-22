const mongoose = require("mongoose");

const coffeeSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    category: String,
    image: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Coffee", coffeeSchema);