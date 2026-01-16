import React from "react";

const ProductCards = () => {
  return (
    <>
      <div className="rounded-3xl bg-neutral-900/10 border border-white/10 backdrop-blur-xl p-5 flex flex-col gap-4 hover:scale-105 transition-all duration-300">
        {/*product image */}
        <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-700"></div>
        {/* info */}
        <div className="flex flex-col gap-1">
          <h3 className="text-white font-medium text-sm">Minimal Sneakers</h3>
          <p className="text-xs text-gray-400">Casual wear</p>
        </div>
        {/* price + cta */}
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm text-gray-300">₹2,999</span>
          <span className="px-4 py-1.5 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-xs hover:bg-violet-500/30 transition cursor-pointer">
            Add to vibe
          </span>
        </div>
      </div>
    </>
  );
};

export default ProductCards;
