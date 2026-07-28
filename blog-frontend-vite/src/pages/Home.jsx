import React, { useState, useEffect } from "react";
import axios from "axios";
import BlogModal from "../components/BlogModal";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [search, setSearch] = useState("");
  const [filterAuthor, setFilterAuthor] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5005/api/blogs/all", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const blogsData = Array.isArray(res.data) ? res.data : res.data.blogs;
        setBlogs(blogsData ? blogsData.reverse() : []);
      } catch (error) {
        console.error("Error fetching blogs:", error);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter(
    (blog) =>
      (blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.author.toLowerCase().includes(search.toLowerCase())) &&
      (filterAuthor === "" || blog.author === filterAuthor)
  );

  const authors = [...new Set(blogs.map((b) => b.author))];

  const handleUpdateBlog = (updatedBlog) => {
    setSelectedBlog(updatedBlog);
    setBlogs(blogs.map(b => b._id === updatedBlog._id ? updatedBlog : b));
  };

  return (
    <div className="min-h-screen font-poppins text-gray-800 relative overflow-hidden bg-[#fef9f3]">
      {/* Background Shapes */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-100 rounded-full opacity-20 -translate-x-1/3 -translate-y-1/3"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-orange-100 rounded-full opacity-20 translate-x-1/4 translate-y-1/4"></div>

      {/* HERO */}
      <section
        className="text-center py-28 px-6 rounded-b-[50px] shadow-xl relative z-10 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black opacity-30 rounded-b-[50px] z-0"></div>

        <h1 className="text-5xl font-extrabold mb-4 tracking-tight text-yellow-300 relative z-10">
          Your Mindspace
        </h1>
        <p className="text-lg text-gray-100 relative z-10">
          Write. Explore. Reflect. Grow — all in one space built for thinkers.
        </p>
      </section>

      {/* ACTION BAR */}
      <section className="max-w-5xl mx-auto my-12 flex flex-col sm:flex-row justify-between gap-4 relative z-10">
        <input
          type="text"
          placeholder="🔍 Search blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl border border-gray-300 bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#b9770e] transition"
        />
        <select
          value={filterAuthor}
          onChange={(e) => setFilterAuthor(e.target.value)}
          className="px-4 py-3 rounded-xl border border-[#4d3823] bg-[#2c1810] hover:bg-[#3b2414] text-white shadow-md focus:outline-none focus:ring-2 focus:ring-[#b9770e] transition cursor-pointer"
        >
          <option value="">All Authors</option>
          {authors.map((author) => (
            <option key={author} value={author}>
              {author}
            </option>
          ))}
        </select>
      </section>

      {/* STATS */}
      <section className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-6 mb-16 relative z-10">
        {[
          { title: "✨ Total Blogs", value: blogs.length, subtitle: "Keep sharing your stories!" },
          { title: "Active Authors", value: authors.length, subtitle: "A growing community of creators." },
          { title: "🕰 Recent Post", value: blogs[0] ? blogs[0].title.slice(0, 25) + "..." : "No posts yet", subtitle: blogs[0] ? "By " + blogs[0].author : "" },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2 text-center cursor-pointer hover:bg-orange-50 border border-transparent hover:border-orange-200"
          >
            <h3 className="text-xl font-semibold mb-2">{stat.title}</h3>
            <p className="text-4xl font-bold text-[#b9770e]">{stat.value}</p>
            <p className="text-gray-500 mt-2">{stat.subtitle}</p>
          </div>
        ))}
      </section>

      {/* BLOG FEED */}
      <section className="max-w-6xl mx-auto px-4 mb-16 relative z-10">
        <h2 className="text-3xl font-bold mb-8 text-center text-[#5c3a21]">Explore Our Collection of Mindful Stories & Thoughts</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array(6).fill(0).map((_, i) => (
              <div key={i} className="bg-[#3b2414]/50 border border-[#4d3823] rounded-2xl p-5 shadow-lg animate-pulse">
                <div className="w-full h-40 bg-gray-600 rounded-lg mb-3"></div>
                <div className="flex justify-between items-center mb-2">
                  <div className="h-6 w-3/4 bg-gray-600 rounded"></div>
                  <div className="h-5 w-12 bg-gray-600 rounded-full"></div>
                </div>
                <div className="h-4 w-full bg-gray-600 rounded mb-1"></div>
                <div className="h-4 w-5/6 bg-gray-600 rounded mb-3"></div>
                <div className="h-3 w-1/4 bg-gray-600 rounded mb-3"></div>
                <div className="flex justify-end gap-2">
                  <div className="h-8 w-16 bg-gray-600 rounded-lg"></div>
                  <div className="h-8 w-20 bg-gray-600 rounded-lg"></div>
                </div>
              </div>
            ))
          ) : filteredBlogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-[#3b2414] border border-[#4d3823] rounded-2xl p-5 shadow-lg cursor-pointer transition-transform transform hover:-translate-y-1 hover:shadow-[#f5b041]/50 flex flex-col"
              onClick={() => setSelectedBlog(blog)}
            >
              {blog.image && (
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
              )}
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-bold text-[#f8c471]">{blog.title}</h3>
                <span className="px-2 py-1 text-xs bg-yellow-100 text-[#b9770e] rounded-full shrink-0 ml-2">
                  Blog
                </span>
              </div>
              <p className="text-[#e8dcb5] text-sm mb-2 line-clamp-3 flex-1">{blog.content}</p>
              <small className="block text-[#e8dcb5]/80 text-xs mb-3">
                {new Date(blog.date).toLocaleDateString()}
              </small>

              <div className="flex justify-between items-center mt-auto border-t border-[#4d3823] pt-3">
                <div className="flex gap-3 text-xs text-gray-400">
                  <span>{blog.likes?.length || 0} Likes</span>
                  <span>{blog.comments?.length || 0} Comments</span>
                </div>
                <div className="flex gap-2">
                  <button
                    className="bg-[#b9770e] hover:bg-[#f5b041] text-white px-3 py-1 rounded-lg text-sm font-semibold transition"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBlog(blog);
                    }}
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MODAL */}
      <BlogModal blog={selectedBlog} onClose={() => setSelectedBlog(null)} onUpdate={handleUpdateBlog} />

      {/* MOTIVATION */}
      <section className="text-center py-16 mb-16 bg-gradient-to-r from-[#fffaf0] to-[#fff3e0] rounded-2xl shadow-md max-w-6xl mx-auto relative z-10">
        <h2 className="text-3xl font-bold mb-3 text-gray-800">💡 Tip of the Day</h2>
        <p className="max-w-2xl mx-auto text-gray-600">
          “Write not just to be read, but to understand your own thoughts better. Reflection is where ideas mature.”
        </p>
      </section>

      {/* FOOTER */}
      <footer className="bg-white text-gray-800 py-12 border-t border-gray-200 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-2">&copy; {new Date().getFullYear()} Blog World. All rights reserved.</p>
          <p className="text-sm text-gray-500">
            Crafted with ❤️ for thinkers and creators. Connect with us on social media!
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
