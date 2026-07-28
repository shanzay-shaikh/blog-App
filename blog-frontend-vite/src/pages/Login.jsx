import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const { login, user } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Auto redirect if already logged in
  useEffect(() => {
    if (user || localStorage.getItem("token")) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    let err = {};
    if (!form.email.includes("@")) err.email = "Invalid email address";
    if (form.password.length < 6) err.password = "Password must be at least 6 characters";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    try {
      await login(form);
      toast.success("Login successful! 🎉");
      navigate("/dashboard");
    } catch (error) {
      console.error("Login error:", error.response || error);
      toast.error(
        error.response?.data?.message || "Invalid email or password. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1f1306] p-6 font-poppins">
      <div className="bg-[#2e1b0f] border border-[#3e2614] rounded-3xl shadow-2xl p-8 sm:p-10 w-full max-w-md transform transition-all hover:scale-[1.02]">
        <h2 className="text-3xl font-bold text-[#f8c471] text-center mb-6 drop-shadow-md">
          Welcome Back 👋
        </h2>
        <p className="text-[#e8dcb5]/80 text-center mb-8">
          Please login to continue to your dashboard
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
          <div>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-[#3b2414] text-white border border-[#5a3b23] focus:outline-none focus:ring-2 focus:ring-[#f8c471] placeholder-gray-400 transition-all"
            />
            {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}
          </div>

          <div>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-[#3b2414] text-white border border-[#5a3b23] focus:outline-none focus:ring-2 focus:ring-[#f8c471] placeholder-gray-400 transition-all"
            />
            {errors.password && <span className="text-red-500 text-sm">{errors.password}</span>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`mt-4 w-full flex justify-center items-center py-3 rounded-xl text-lg font-semibold transition-all shadow-lg ${
              loading
                ? "bg-gray-500 cursor-not-allowed text-white"
                : "bg-[#b9770e] hover:bg-[#f5b041] text-white hover:shadow-[#f5b041]/50"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-[#f8c471]/80 mt-6">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-[#f5b041] font-semibold cursor-pointer hover:underline hover:text-[#f8c471] transition"
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
