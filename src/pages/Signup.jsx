import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/Interceptor";
import toast from "react-hot-toast";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const signupFunction = async (data) => {
    try {
      const response = await API.post("/signup", data);
      setFormData(response.data.data);
      if (response.status === 201) {
        toast.success(response.data.message || "Registered");
        navigate("/login");
      }
    } catch (err) {
      console.log(err.message || "Something went wrong");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmission = (e) => {
    e.preventDefault();
    console.log(formData);
    signupFunction(formData);

    setFormData({
      name: "",
      email: "",
      password: "",
    });
  };
  return (
    <>
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
        <div className="w-full max-w-md rounded-3xl bg-neutral-900/70 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/60 p-8 flex flex-col gap-6">
          <div className="text-center flex flex-col gap-1">
            <h1 className="text-2xl font-semibold text-white tracking-wide">
              Create your account
            </h1>
            <p className="text-sm text-gray-400">Start shopping your vibe</p>
          </div>
          <form onSubmit={handleSubmission}>
            <div className="flex flex-col gap-4 mt-4">
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-400/40"
              />
              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="Email"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-400/40"
              />
              <input
                type="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-sm focus:outline-none focus:border-violet-400/40"
              />
            </div>
            <button className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-medium shadow-lg shadow-violet-500/30 hover:scale-[1.02] transition">
              Create account
            </button>
          </form>

          <div className="flex items-center gap-3 mt-4">
            <span className="flex-1 h-px bg-white/10"> </span>

            <span className="text-xs text-gray-500">or</span>
            <span className="flex-1 h-px bg-white/10"></span>
          </div>

          <p className="text-center text-sm text-gray-400">
            Already have an account?
            <span className="text-violet-400 cursor-pointer hover:underline">
              Login
            </span>
          </p>
        </div>
      </div>
    </>
  );
};

export default Signup;
