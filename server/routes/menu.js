const express = require("express");
const router = express.Router();
const Coffee = require("../models/Coffee");

router.get("/", async (req, res) => {
  const menu = await Coffee.find();
  res.json(menu);
});

router.post("/", async (req, res) => {
  const newCoffee = new Coffee(req.body);
  await newCoffee.save();
  res.json(newCoffee);
});

module.exports = router;
