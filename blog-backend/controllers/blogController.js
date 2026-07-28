import Blog from "../models/Blog.js";

// Public: Get all blogs
export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ date: -1 }); // latest first
    res.status(200).json({ blogs });
  } catch (err) {
    res.status(500).json({ message: "Error fetching blogs", error: err });
  }
};

// Private: Get blogs for logged-in user
export const getUserBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ author: req.user.name }).sort({ date: -1 });
    res.status(200).json({ blogs });
  } catch (err) {
    res.status(500).json({ message: "Error fetching blogs", error: err });
  }
};

// Create Blog
export const createBlog = async (req, res) => {
  try {
    const { title, content, image } = req.body;
    const newBlog = new Blog({
      title,
      content,
      image,
      author: req.user.name,
      date: new Date(),
    });
    await newBlog.save();
    res.status(201).json({ message: "Blog created ✅", blog: newBlog });
  } catch (err) {
    res.status(500).json({ message: "Error creating blog", error: err });
  }
};

// Update Blog
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    if (blog.author !== req.user.name) return res.status(403).json({ message: "Forbidden" });

    const { title, content, image } = req.body;
    blog.title = title;
    blog.content = content;
    blog.image = image;
    await blog.save();
    res.status(200).json({ message: "Blog updated ✅", blog });
  } catch (err) {
    res.status(500).json({ message: "Error updating blog", error: err });
  }
};

// Delete Blog
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    if (blog.author !== req.user.name) return res.status(403).json({ message: "Forbidden" });

    await blog.deleteOne();
    res.status(200).json({ message: "Blog deleted ✅" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting blog", error: err });
  }
};

// Like/Unlike Blog
export const likeBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const username = req.user.name;
    const index = blog.likes.indexOf(username);
    
    if (index === -1) {
      blog.likes.push(username); // Like
    } else {
      blog.likes.splice(index, 1); // Unlike
    }

    await blog.save();
    res.status(200).json({ message: "Like updated", likes: blog.likes });
  } catch (err) {
    res.status(500).json({ message: "Error liking blog", error: err });
  }
};

// Comment on Blog
export const commentBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    const newComment = {
      user: req.user.name,
      text: req.body.text
    };

    blog.comments.push(newComment);
    await blog.save();
    res.status(200).json({ message: "Comment added", comments: blog.comments });
  } catch (err) {
    res.status(500).json({ message: "Error adding comment", error: err });
  }
};
