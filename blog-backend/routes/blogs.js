import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { 
  getAllBlogs, 
  getUserBlogs, 
  createBlog, 
  updateBlog, 
  deleteBlog,
  likeBlog,
  commentBlog
} from "../controllers/blogController.js";

const router = express.Router();

// Public: Get all blogs (for Home page)
router.get("/all", getAllBlogs);

// Private: Get blogs for logged-in user
router.get("/", verifyToken, getUserBlogs);

// Create Blog
router.post("/create", verifyToken, createBlog);

// Update Blog
router.put("/:id", verifyToken, updateBlog);

// Delete Blog
router.delete("/:id", verifyToken, deleteBlog);

// Like/Unlike Blog
router.put("/:id/like", verifyToken, likeBlog);

// Comment on Blog
router.post("/:id/comment", verifyToken, commentBlog);

export default router;
