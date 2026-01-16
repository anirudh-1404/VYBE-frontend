import React from "react";
import { Search, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div
        className="flex items-center gap-6 px-7 py-3 rounded-full 
        bg-black/70 backdrop-blur-2xl 
        border border-white/10 
        shadow-xl shadow-black/50 
        transition-all duration-300 hover:shadow-violet-500/20"
      >
        <Link to="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse group-hover:bg-violet-500"></span>
            <h1 className="text-white font-semibold tracking-widest text-sm group-hover:text-violet-400 transition">
              VYBE
            </h1>
          </div>
        </Link>

        <ul className="flex items-center gap-5">
          <Link to="/shop">
            <li
              className="text-gray-400 text-sm cursor-pointer px-3 py-1 rounded-full 
              hover:text-white hover:bg-white/10 hover:scale-105 
              transition-all duration-200"
            >
              Shop
            </li>
          </Link>
          <li
            className="text-gray-400 text-sm cursor-pointer px-3 py-1 rounded-full 
              hover:text-white hover:bg-white/10 hover:scale-105 
              transition-all duration-200"
          >
            Explore
          </li>

          <li
            className="text-violet-400 text-sm cursor-pointer px-3 py-1 rounded-full 
            bg-violet-500/10 border border-violet-400/40 
            hover:bg-violet-500/20 hover:shadow-md hover:shadow-violet-500/30 
            transition"
          >
            AI Pick
          </li>
        </ul>

        <button
          className="w-9 h-9 flex items-center justify-center rounded-full 
          text-gray-300 hover:text-white hover:bg-white/10 
          transition-all duration-200"
        >
          <Search size={18} strokeWidth={1.6} />
          <span className="text-[10px] text-gray-500 ml-1">/</span>
        </button>

        <div
          className="flex items-center gap-2 px-3 py-1 rounded-full 
          bg-violet-500/10 border border-violet-400/30 
          cursor-pointer hover:bg-violet-500/20 hover:scale-105 
          transition-all duration-200"
        >
          <span className="text-sm">😎</span>
          <span className="text-xs text-violet-300">Casual</span>
        </div>

        <div
          className="relative w-9 h-9 flex items-center justify-center rounded-full 
          hover:bg-white/10 transition-all duration-200"
        >
          <ShoppingCart size={18} strokeWidth={1.6} className="text-gray-300" />
          <span
            className="absolute -top-1 -right-1 text-[10px] 
            bg-violet-500 text-white px-1.5 rounded-full 
            shadow-md shadow-violet-500/40 animate-pulse"
          >
            2
          </span>
        </div>

        <div
          className="w-9 h-9 rounded-full 
          bg-gradient-to-br from-violet-500 to-pink-500 
          flex items-center justify-center cursor-pointer 
          hover:scale-110 hover:shadow-lg hover:shadow-pink-500/30 
          transition-all duration-300"
        >
          <span className="text-xs font-semibold text-white">A</span>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/login">
            <button
              className="text-sm text-gray-300 px-4 py-1.5 rounded-full 
            border border-white/10 
            hover:text-white hover:bg-white/10 
            transition"
            >
              Login
            </button>
          </Link>
          <Link to="/signup">
            <button
              className="text-sm text-white px-4 py-1.5 rounded-full 
            bg-gradient-to-r from-violet-500 to-pink-500 
            hover:from-violet-600 hover:to-pink-600 
            shadow-lg shadow-violet-500/30 
            transition-all duration-300"
            >
              Register
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
