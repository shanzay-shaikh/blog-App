import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { token, logout } = useAuth(); // Destructure logout from context

  const handleLogout = () => {
    logout(); // Use context logout to clear all state
    navigate("/login");
  };

  // ❌ Hide navbar only on deep dashboard pages (like /dashboard/edit, /dashboard/manage)
  if (
    location.pathname !== "/dashboard" &&
    location.pathname !== "/dashboard/create" &&
    location.pathname.startsWith("/dashboard")
  ) {
    return null;
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#2e1b0f] shadow-md flex flex-col sm:flex-row items-center justify-between px-4 sm:px-10 py-3 sm:py-4 text-white gap-2 sm:gap-0">
      {/* 🌈 Logo / Title */}
      <h1
        onClick={() => navigate("/")}
        className="text-2xl font-extrabold tracking-wide cursor-pointer bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent"
      >
        BlogWorld ✨
      </h1>

      {/* 🌍 Navigation Links */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold">
        <Link to="/" className="hover:text-[#b9770e] transition">
          Home
        </Link>
        <Link to="/dashboard/create" className="hover:text-[#b9770e] transition">
          Create Blog
        </Link>
        <Link to="/dashboard" className="hover:text-[#b9770e] transition">
          Dashboard
        </Link>

        {!token ? (
          <>
            <Link to="/login" className="hover:text-[#b9770e] transition">
              Login
            </Link>
            <Link to="/signup" className="hover:text-[#b9770e] transition">
              Signup
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-[#b9770e] px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-white hover:bg-[#f5b041] transition text-xs sm:text-sm shadow-md"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
