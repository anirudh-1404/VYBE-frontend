import React from "react";

const Hero = () => {
  return (
    <>
      <section className="min-h-screen bg-[#0A0A0A] flex items-center justify-center pt-32">
        <div className="max-w-6xl w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* left side */}
          <div className="flex flex-col gap-6">
            <span className="text-sm text-violet-400 tracking-widest uppercase">
              AI-Powered Shopping Experience
            </span>
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Shop the vibe.
            </h1>
            <p className="text-gray-400 text-lg max-w-xl">
              VYBE curates products based on your mood, intent, and styles - not
              endless scrolling
            </p>
            <div className="flex items-center gap-4 mt-4">
              <button className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-500 to-pink-500 text-white font-medium shadow-lg shadow-violet-500/30 hover:scale-105 cursor-pointer transition">
                Let AI Pick for Me
              </button>
              <button className="px-6 py-3 rounded-full border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 cursor-pointer transition">
                Explore Manually
              </button>
            </div>
          </div>

          {/* right side */}
          <div className="relative flex items-center justify-center">
            {/* background glow */}
            <div className="absolute w-96 h-96 bg-violet-500/20 blur-3xl rounded-full" />
            {/* floating product card */}
            <div
              className="relative w-72 h-96 rounded-3xl 
    bg-neutral-900 border border-white/10 
    backdrop-blur-xl shadow-2xl shadow-black/60 
    flex flex-col justify-between p-6
    hover:scale-105 transition-all duration-500"
            >
              <span
                className="self-start text-xs px-3 py-1 rounded-full 
      bg-violet-500/10 border border-violet-400/30 
      text-violet-300 tracking-wide"
              >
                AI Pick
              </span>

              <div className="flex-1 flex items-center justify-center">
                <div
                  className="w-40 h-40 rounded-2xl 
        bg-gradient-to-br from-neutral-800 to-neutral-700 
        shadow-inner"
                >
                  {/* image later */}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="text-white font-semibold text-lg">
                  Minimal Sneakers
                </h3>

                <p className="text-gray-400 text-sm">
                  Matches your casual vibe
                </p>

                <div className="flex items-center justify-between mt-2">
                  <span className="text-gray-300 text-sm">₹2,999</span>

                  <button
                    className="px-4 py-1.5 rounded-full 
          bg-violet-500/20 border border-violet-400/30 
          text-violet-300 text-sm 
          hover:bg-violet-500/30 transition"
                  >
                    Add to vibe
                  </button>
                </div>
              </div>
            </div>
            =
            <div
              className="absolute -right-10 top-20 w-24 h-32 
    rounded-2xl bg-neutral-900/80 border border-white/10 
    backdrop-blur-xl shadow-lg 
    flex items-center justify-center
    rotate-6"
            >
              <span className="text-xs text-gray-400">+12%</span>
            </div>
            <div
              className="absolute -left-10 bottom-24 w-20 h-24 
    rounded-2xl bg-neutral-900/80 border border-white/10 
    backdrop-blur-xl shadow-lg 
    flex items-center justify-center
    -rotate-6"
            >
              <span className="text-xs text-gray-400">Trending</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
