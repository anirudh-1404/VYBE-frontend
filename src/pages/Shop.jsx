import React from "react";
import ProductCards from "../components/ProductCards";

const Shop = () => {
  return (
    <>
      <section className="min-h-screen bg-[#0A0A0A] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-2 mb-12">
            <h1 className="text-3xl font-semibold text-white">Shop</h1>
            <p className="text-sm text-gray-400 max-w-lg">
              Curated products, matched to your vibe
            </p>
          </div>
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-3">
              <span className="px-4 py-1.5 rounded-full text-sm bg-white/10 text-white cursor-pointer">
                All
              </span>
              <span className="px-4 py-1.5 rounded-full text-sm bg-violet-500/10 text-violet-300 border border-violet-400/30 cursor-pointer">
                😎 Casual
              </span>
              <span className="px-4 py-1.5 rounded-full text-sm bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 cursor-pointer">
                ⚡️ Quick
              </span>
              <span className="px-4 py-1.5 rounded-full text-sm bg-pink-500/10 text-pink-300 border border-pink-400/30 cursor-pointer">
                💎 Premium
              </span>
            </div>
            <select
              name="sort"
              id="sort"
              className="bg-neutral-900 border border-white/10 text-sm text-gray-300 rounded-xl px-4 py-2 focus:outline-none"
            >
              <option value="latest">Latest</option>
              <option value="price">Price</option>
              <option value="popular">Popular</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCards />
          </div>
        </div>
      </section>
    </>
  );
};

export default Shop;
