const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const Coffee = require("./models/Coffee");
const Contact = require("./models/Contact");
const Review = require("./models/Review");
const authRoutes = require("./routes/auth");
const coffeeRoutes = require("./routes/menu");

const app = express();

app.use(cors({
  origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/coffees", coffeeRoutes);

const auth = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(token, "secretkey");

    req.user = { id: decoded.id };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

app.get("/", (req, res) => {
  res.send("API running");
});

app.post("/contact", async (req, res) => {
  try {
    const newMessage = new Contact(req.body);
    const saved = await newMessage.save();

    res.status(201).json({ message: "Message saved", data: saved });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/reviews", auth, async (req, res) => {
  try {
    const { name, text, rating } = req.body;

    const review = new Review({
      name,
      text,
      rating: Number(rating),
      userId: req.user.id
    });

    const saved = await review.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/reviews", async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/reviews/:id", auth, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) return res.status(404).json({ message: "Not found" });

    if (review.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    review.text = req.body.text;
    review.rating = req.body.rating;

    const updated = await review.save();
    res.json(updated);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/reviews/:id", auth, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) return res.status(404).json({ message: "Not found" });

    if (review.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await review.deleteOne();

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

mongoose
  .connect("mongodb://127.0.0.1:27017/coffeeshop")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => console.log("Server running on 5000"));
  })
  .catch((err) => console.error(err));