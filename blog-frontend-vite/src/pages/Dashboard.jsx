import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import BlogModal from "../components/BlogModal";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [editingBlog, setEditingBlog] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [form, setForm] = useState({ title: "", content: "", image: "" });
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const categories = ["All", "Tech", "Travel", "Food", "Lifestyle"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  useEffect(() => {
    if (user) {
      const fetchBlogs = async () => {
        try {
          const token = localStorage.getItem("token");
          const res = await axios.get("http://localhost:5005/api/blogs", {
            headers: { Authorization: `Bearer ${token}` },
          });
          const data = Array.isArray(res.data) ? res.data : res.data.blogs || [];
          const userBlogs = data.filter((b) => b.author === user.name);
          setBlogs(userBlogs.reverse());
        } catch (error) {
          console.error("Error fetching blogs:", error);
          if (error.response && error.response.status === 401) {
             toast.error("Session expired. Please log in again.", { theme: "colored" });
             logout();
             navigate("/login");
          }
        } finally {
          setLoading(false);
        }
      };
      fetchBlogs();
    }
  }, [user]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleEdit = (blog) => {
    setEditingBlog(blog._id);
    setForm({ title: blog.title, content: blog.content, image: blog.image || "" });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        `http://localhost:5005/api/blogs/${editingBlog}`,
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const updatedBlogs = blogs.map((b) =>
        b._id === editingBlog ? res.data.blog : b
      );
      setBlogs(updatedBlogs);
      setEditingBlog(null);
      toast.success("Blog updated successfully!", { theme: "colored" });
    } catch (error) {
      toast.error("Failed to update blog", { theme: "colored" });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5005/api/blogs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogs(blogs.filter((b) => b._id !== id));
      toast.success("Blog deleted successfully!", { theme: "colored" });
    } catch (error) {
      toast.error("Failed to delete blog", { theme: "colored" });
    }
  };

  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter((b) =>
          b.content.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#fef9f3] text-[#1f1306] font-poppins relative">
      
      {/* Toggle Button (All Screens) */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 bg-[#2e1b0f] text-[#f8c471] p-3 rounded-full shadow-lg hover:bg-[#b9770e] hover:text-white transition"
      >
        {isSidebarOpen ? "✕" : "☰"}
      </button>

      {/* Sidebar Overlay (Mobile Only - Drawer effect) */}
      {isSidebarOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-[#2e1b0f] flex flex-col items-center py-10 px-5 shadow-2xl z-40 transition-transform duration-300 rounded-tr-[2.5rem] ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <h2 className="text-2xl font-extrabold mb-6 tracking-wide text-[#f8c471] mt-10">Dashboard</h2>
        <p className="mb-6 text-sm italic text-[#e8dcb5]">Welcome, {user.name}</p>

        <Link
          to="/"
          className="w-full text-center py-2 mb-3 rounded-lg bg-[#3b2414] text-[#f8c471] font-semibold hover:bg-[#b9770e] hover:text-white transition"
        >
           Home
        </Link>

        <Link
          to="/dashboard/create"
          className="w-full text-center py-2 mb-3 rounded-lg bg-[#3b2414] text-[#f8c471] font-semibold hover:bg-[#b9770e] hover:text-white transition"
        >
          + New Blog
        </Link>

        <button
          onClick={logout}
          className="mt-auto bg-[#3b2414] hover:bg-[#b9770e] px-6 py-2 rounded-lg font-semibold transition text-white"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 p-5 sm:p-8 pt-20 sm:pt-16 w-full max-w-full overflow-hidden transition-all duration-300 ${isSidebarOpen ? "md:ml-64" : "ml-0"}`}>
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-5 sm:mb-8 text-[#1f1306]">
          ✨ Your Blog Collection
        </h1>

        {/* Categories */}
        <div className="flex sm:justify-center overflow-x-auto flex-nowrap gap-2 sm:gap-3 mb-6 pb-2 px-2 sm:px-0 w-full snap-x hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 whitespace-nowrap snap-start shrink-0 ${
                selectedCategory === cat
                  ? "bg-[#b9770e] text-white shadow-md"
                  : "bg-[#3b2414] text-[#f8c471] hover:bg-[#b9770e] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="bg-[#3b2414]/50 border border-[#4d3823] rounded-2xl p-5 shadow-lg animate-pulse">
                <div className="w-full h-40 bg-gray-600 rounded-lg mb-3"></div>
                <div className="h-6 w-3/4 bg-gray-600 rounded mb-2"></div>
                <div className="h-4 w-full bg-gray-600 rounded mb-1"></div>
                <div className="h-4 w-5/6 bg-gray-600 rounded mb-3"></div>
                <div className="h-3 w-1/4 bg-gray-600 rounded mb-3"></div>
                <div className="flex justify-end gap-2">
                  <div className="h-8 w-16 bg-gray-600 rounded-lg"></div>
                  <div className="h-8 w-16 bg-gray-600 rounded-lg"></div>
                </div>
              </div>
            ))
          ) : filteredBlogs.length === 0 ? (
            <p className="col-span-full text-center text-[#1f1306] italic">
              No blogs found under this category.
            </p>
          ) : (
            filteredBlogs.map((blog) => (
              <div
                key={blog._id}
                className="bg-[#3b2414] border border-[#4d3823] rounded-2xl p-5 shadow-lg hover:shadow-[#f5b041]/50 transition-transform duration-300 hover:-translate-y-1 flex flex-col cursor-pointer"
                onClick={() => setSelectedBlog(blog)}
              >
                {blog.image && (
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-40 object-cover rounded-lg mb-3"
                  />
                )}
                <h3 className="text-lg font-bold text-[#f8c471] mb-2">{blog.title}</h3>
                <p className="text-[#e8dcb5] text-sm mb-2 line-clamp-3 flex-1">{blog.content}</p>
                <small className="block text-[#e8dcb5]/80 text-xs mb-3">
                  {new Date(blog.date).toLocaleDateString()}
                </small>

                <div className="flex justify-between items-center mt-auto border-t border-[#4d3823] pt-3">
                  <div className="flex gap-3 text-xs text-gray-400">
                    <span>{blog.likes?.length || 0} Likes</span>
                    <span>{blog.comments?.length || 0} Comments</span>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={(e) => { e.stopPropagation(); handleEdit(blog); }}
                      className="bg-[#b9770e] hover:bg-[#f5b041] text-white px-3 py-1 rounded-lg text-sm font-semibold transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(blog._id); }}
                      className="bg-[#4d3823] hover:bg-[#b9770e] text-white px-3 py-1 rounded-lg text-sm font-semibold transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* View Modal */}
      <BlogModal 
        blog={selectedBlog} 
        onClose={() => setSelectedBlog(null)} 
        onUpdate={(updatedBlog) => {
          setSelectedBlog(updatedBlog);
          setBlogs(blogs.map(b => b._id === updatedBlog._id ? updatedBlog : b));
        }} 
      />

      {/* Edit Modal */}
      {editingBlog && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <form
            onSubmit={handleSave}
            className="bg-[#3b2414] p-5 rounded-2xl shadow-2xl w-11/12 max-w-md border border-[#4d3823] flex flex-col space-y-3"
          >
            <h3 className="text-center text-xl font-extrabold text-[#f8c471] mb-2">
              ✏️ Edit Blog
            </h3>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="Blog Title"
              className="border border-[#4d3823] bg-[#2e1b0f] rounded-lg p-3 text-[#f8c471] focus:outline-none focus:ring-2 focus:ring-[#b9770e]"
            />
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Image URL"
              className="border border-[#4d3823] bg-[#2e1b0f] rounded-lg p-3 text-[#f8c471] focus:outline-none focus:ring-2 focus:ring-[#b9770e]"
            />
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              required
              placeholder="Blog Content"
              className="border border-[#4d3823] bg-[#2e1b0f] rounded-lg p-3 min-h-[120px] text-[#f8c471] focus:outline-none focus:ring-2 focus:ring-[#b9770e]"
            />
            <div className="flex justify-end gap-3">
              <button
                type="submit"
                className="bg-[#b9770e] hover:bg-[#f5b041] text-white px-5 py-2 rounded-lg font-semibold transition"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditingBlog(null)}
                className="bg-[#4d3823] hover:bg-[#b9770e] text-white px-5 py-2 rounded-lg font-semibold transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
