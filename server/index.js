const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Comment = require("./commentModel");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/commentdb";

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// POST - Add a new comment or reply
app.post("/api/comments", async (req, res) => {
  try {
    const { username, text, parentId } = req.body;

    if (!username || !text) {
      return res.status(400).json({ message: "Username and text are required" });
    }

    const newComment = new Comment({
      username,
      text,
      parentId: parentId || null,
    });

    const saved = await newComment.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error saving comment:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET - Fetch all comments
app.get("/api/comments", async (req, res) => {
  try {
    const allComments = await Comment.find().sort({ createdAt: 1 });
    res.status(200).json(allComments);
  } catch (err) {
    console.error("Error fetching comments:", err);
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
