import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/Interceptor";
import toast from "react-hot-toast";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const loginFunction = async (data) => {
    try {
      const response = await API.post("/login", data);
      // console.log(response.data);
      setFormData(response.data);
      if (response.status === 200) {
        toast.success(response.data.message);
        navigate("/");
      }
    } catch (err) {
      // toast.error(err.message);
      console.log("Something went wrong", err.message);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    loginFunction(formData);
    console.log(formData);
    setFormData({
      email: "",
      password: "",
    });
    // console.log(`Welcome back ${.name}`);
  };
  return (
    <>
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl bg-neutral-900/70 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/60 p-8">
          <div className="text-center flex flex-col gap-1">
            <h1 className="text-2xl font-semibold text-white tracking-wide">
              Welcome back
            </h1>
            <p className="text-sm text-gray-400">Login to continue your vibe</p>
          </div>
          <form action="" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-4 mt-6">
              <input
                type="email"
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-400/40"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-400/40"
              />
            </div>
            <button className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-medium shadow-lg shadow-violet-500/30 hover:scale-[1.02] transition cursor-pointer">
              Login
            </button>
          </form>
          <p className="text-center text-sm text-gray-400 mt-4">
            Don't have an account?
            <span className="text-violet-400 cursor-pointer hover:underline">
              Register
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
