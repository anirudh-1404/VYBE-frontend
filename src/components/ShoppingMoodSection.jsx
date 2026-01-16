import React from "react";

const ShoppingMoodSection = () => {
  return (
    <>
      <section className="w-full bg-[#0A0A0A] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-2 mb-12">
            <div className="text-2xl font-semibold text-white">
              Choose your shopping mood
            </div>
            <p className="text-sm text-gray-400 max-w-md">
              We'll tailor the experience based on how you feel
            </p>
          </div>
          <div className="grid brid-cols-1 sm:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-neutral-900/80 border border-white/10 backdrop-blur-xl p-6 flex flex-col gap-4 cursor-pointer hover:scale-105 hover:shadow-xl transition-all duration-300">
              <span className="text-2xl">😎</span>
              <h3 className="text-white font-medium text-lg">Casual</h3>
              <p className="text-sm text-gray-400">
                Relaxed picks for everyday comfort
              </p>
              <span className="text-sm text-violet-400 mt-auto">Explore</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ShoppingMoodSection;
