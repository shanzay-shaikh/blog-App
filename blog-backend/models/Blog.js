import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String,
  date: { type: Date, default: Date.now },
  image: String,
  likes: [String],
  comments: [
    {
      user: String,
      text: String,
      date: { type: Date, default: Date.now }
    }
  ]
});

export default mongoose.model("Blog", blogSchema);
