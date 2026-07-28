import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import authRoutes from "./routes/auth.js";
import blogRoutes from "./routes/blogs.js"; // renamed to blogs.js

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/blogs", blogRoutes);

// Root Route
app.get("/", (req, res) => {
  res.send("Welcome to the Blog API 🚀");
});

// Server
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
