import React from "react";

const Home: React.FC = () => (
  <main className="h-[85vh] flex flex-col items-center justify-center text-center px-6">
    <h1 className="text-6xl font-extrabold text-purple-400 mb-6">
      Welcome to NeoTech
    </h1>
    <p className="text-lg text-purple-900 max-w-2xl leading-relaxed mb-8">
      Pioneering the future of digital innovation with sleek design, advanced
      technology, and futuristic experiences crafted for tomorrow.
    </p>
    <button className="bg-purple-500 text-black px-6 py-3 rounded-md font-semibold hover:bg-purple-400 transition">
      Explore
    </button>
  </main>
);

export default Home;
