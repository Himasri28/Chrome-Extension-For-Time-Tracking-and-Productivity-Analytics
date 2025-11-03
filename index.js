// index.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB (optional)
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tracker")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Schema + Model
const recordSchema = new mongoose.Schema({
  website: String,
  duration: Number,
  date: { type: Date, default: Date.now },
});
const Record = mongoose.model("Record", recordSchema);

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Server is running ✅");
});

// ✅ API route
app.post("/save", async (req, res) => {
  try {
    const { website, duration } = req.body;
    await Record.create({ website, duration });
    res.json({ message: "Saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error saving data" });
  }
});

// ✅ Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
