import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext";

const BlogModal = ({ blog, onClose, onUpdate }) => {
  const { user, token } = useAuth();
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);

  if (!blog) return null;

  const handleLike = async () => {
    if (!token) return toast.error("Please login to like!");
    try {
      const res = await axios.put(`http://localhost:5005/api/blogs/${blog._id}/like`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onUpdate({ ...blog, likes: res.data.likes });
    } catch (err) {
      toast.error("Failed to like blog");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!token) return toast.error("Please login to comment!");
    if (!commentText.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post(`http://localhost:5005/api/blogs/${blog._id}/comment`, { text: commentText }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onUpdate({ ...blog, comments: res.data.comments });
      setCommentText("");
    } catch (err) {
      toast.error("Failed to add comment");
    } finally {
      setLoading(false);
    }
  };

  const hasLiked = user && blog.likes?.includes(user.name);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-[#2e1b0f] text-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">✕</button>
        {blog.image && <img src={blog.image} className="w-full h-64 object-cover rounded-xl mb-4" alt="Blog cover" />}
        <h2 className="text-3xl font-bold text-[#f8c471] mb-2">{blog.title}</h2>
        <p className="text-sm text-gray-400 mb-4">By {blog.author} • {new Date(blog.date).toLocaleDateString()}</p>
        <p className="text-[#e8dcb5] leading-relaxed mb-6 whitespace-pre-wrap">{blog.content}</p>
        
        <div className="flex items-center gap-4 mb-6 border-t border-[#4d3823] pt-4">
          <button onClick={handleLike} className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${hasLiked ? 'bg-[#f5b041] text-[#2e1b0f]' : 'bg-[#3b2414] hover:bg-[#b9770e]'}`}>
            <span>{hasLiked ? '❤️ Liked' : '🤍 Like'}</span>
            <span className="bg-black/20 px-2 py-0.5 rounded-full">{blog.likes?.length || 0}</span>
          </button>
        </div>

        <div className="border-t border-[#4d3823] pt-6">
          <h3 className="text-xl font-semibold mb-4 text-[#f8c471]">Comments ({blog.comments?.length || 0})</h3>
          
          <div className="space-y-4 mb-6">
            {blog.comments?.map((c, i) => (
              <div key={i} className="bg-[#3b2414] p-3 rounded-xl">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-sm text-[#f5b041]">{c.user}</span>
                  <span className="text-xs text-gray-400">{new Date(c.date).toLocaleDateString()}</span>
                </div>
                <p className="text-sm text-[#e8dcb5]">{c.text}</p>
              </div>
            ))}
            {!blog.comments?.length && <p className="text-gray-400 text-sm">No comments yet. Be the first!</p>}
          </div>

          <form onSubmit={handleComment} className="flex gap-2">
            <input 
              type="text" 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder={token ? "Write a comment..." : "Login to comment"}
              disabled={!token}
              className="flex-1 bg-[#3b2414] text-white px-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f5b041]"
            />
            <button 
              type="submit" 
              disabled={!token || loading}
              className="bg-[#b9770e] hover:bg-[#f5b041] text-white px-6 py-2 rounded-xl font-semibold disabled:opacity-50"
            >
              {loading ? "..." : "Post"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BlogModal;
