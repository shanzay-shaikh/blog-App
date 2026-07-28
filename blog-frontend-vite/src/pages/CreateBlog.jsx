import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CreateBlog = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", content: "", image: null });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const convertToBase64 = (file) =>
    new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) {
      toast.warn("⚠️ Title and content are required!", { theme: "colored" });
      return;
    }
    setLoading(true);
    try {
      const imageBase64 = await convertToBase64(form.image);
      const newBlog = {
        title: form.title,
        content: form.content,
        image: imageBase64,
        author: user?.name || "Anonymous",
        date: new Date().toISOString(),
      };

      const token = localStorage.getItem("token");
      if (!token) {
        toast.error(" Please log in before creating a blog!", { theme: "colored" });
        setLoading(false);
        return;
      }

      await axios.post("http://localhost:5005/api/blogs/create", newBlog, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      });

      toast.success("🎉 Blog published successfully!", { position: "top-center", theme: "colored" });
      setTimeout(() => navigate("/"), 2000);
    } catch (error) {
      console.error("Error creating blog:", error.response || error);
      toast.error("❌ Failed to publish. Please try again!", { theme: "colored" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf6f1] text-[#2c1810] font-poppins pb-12">
      <ToastContainer />

      {/* HEADER */}
      <section className="relative text-center py-14 px-6 bg-[#2c1810] text-[#f8c471] rounded-b-[40px] shadow-xl">
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 flex items-center gap-2 text-[#fdf3e1]/80 hover:text-[#f8c471] transition font-semibold"
        >
          <span>← Back</span>
        </button>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-2 tracking-tight mt-4">
           Create Your Blog
        </h1>
        <p className="text-base sm:text-lg text-[#fdf3e1]/80">
          Share your story, ideas, or reflections with the world 
        </p>
      </section>

      {/* FORM */}
      <section className="max-w-3xl mx-auto bg-[#fffaf3] border border-[#e0c7a1] rounded-2xl p-6 mt-8 shadow-md hover:shadow-xl transition">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* TITLE */}
          <div>
            <label className="block mb-1 text-sm font-semibold text-[#6b4e2f] uppercase tracking-widest">
              Blog Title
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter a catchy blog title..."
              className="w-full p-3 rounded-lg bg-[#faf6f1] border border-[#e0c7a1] text-[#2c1810] placeholder-[#9b7c5e] focus:ring-2 focus:ring-[#b9770e] focus:border-[#b9770e] outline-none transition"
            />
          </div>

          {/* CONTENT */}
          <div>
            <label className="block mb-1 text-sm font-semibold text-[#6b4e2f] uppercase tracking-widest">
              Blog Content
            </label>
            <textarea
              name="content"
              rows="4"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your story here..."
              className="w-full p-3 rounded-lg bg-[#faf6f1] border border-[#e0c7a1] text-[#2c1810] placeholder-[#9b7c5e] focus:ring-2 focus:ring-[#b9770e] focus:border-[#b9770e] resize-none outline-none transition"
            />
          </div>

          {/* IMAGE UPLOAD */}
          <div>
            <label className="block mb-1 text-sm font-semibold text-[#6b4e2f] uppercase tracking-widest">
              Upload Image
            </label>
            <div className="relative border-2 border-dashed border-[#e0c7a1] rounded-xl overflow-hidden bg-[#faf6f1] hover:border-[#b9770e] transition">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
              />
              {preview ? (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-40 object-cover rounded-xl transition-transform duration-300 hover:scale-105"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-[#9b7c5e]">
                  <span className="text-4xl mb-1">📸</span>
                  <p className="text-sm font-medium">Click or drag an image to upload</p>
                </div>
              )}
            </div>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`mt-3 py-2 text-base font-bold rounded-lg bg-[#b9770e] hover:bg-[#f5b041] text-white shadow-md transition-all duration-300 transform hover:-translate-y-1 active:scale-95 ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? " Publishing..." : "Publish Blog"}
          </button>
        </form>
      </section>
    </div>
  );
};

export default CreateBlog;
