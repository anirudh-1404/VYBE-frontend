import React from "react";

const ProductRecommendations = () => {
  return (
    <>
      <section className="w-full bg-[#0A0A0A] py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-semibold text-white">
              Recommended for your vibe
            </h2>
            <span className="text-sm text-violet-400">AI-curated picks</span>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4">
            <div className="min-w-[260px] h-[360px] rounded-3xl bg-neutral-900 border border-white/10 backdrop-blur-xl shadow-xl p-5 flex flex-col justify-between hover:scale-105 transition-all duration-300">
              <span className="self-start text-xs px-3 py-1 rounded-full bg-violet-500/10 border border-violet-400/30 text-violet-300">
                AI Pick
              </span>
              <div className="w-full h-40 rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-700"></div>
              <div className="flex flex-col gap-1 mt-3">
                <h3 className="text-white font-medium text-sm">
                  Minimal Sneakers
                </h3>
                <p className="text-xs text-gray-400">
                  Perfect for casual vibes
                </p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="text-sm text-gray-300">₹2,999</span>
                <button className="px-4 py-1.5 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs hover:bg-violet-500/30 transition">
                  Add to vibe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductRecommendations;
