"use client";
import type { NextPage } from "next";
import { useState } from "react";

const CanvaPage: NextPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-gradient-to-b from-[#4B38D3] to-[#00C4CC] min-h-screen text-white font-sans">
      <header className="flex justify-between items-center p-6 max-w-7xl mx-auto w-full">
        <div className="text-4xl font-bold">Canva</div>
        <nav className="hidden md:flex items-center space-x-8 text-lg">
          <a href="#" className="hover:underline">Design</a>
          <a href="#" className="hover:underline">Product</a>
          <a href="#" className="hover:underline">Plans</a>
          <a href="#" className="hover:underline">Business</a>
          <a href="#" className="hover:underline">Education</a>
          <a href="#" className="hover:underline">Help</a>
        </nav>
        <div className="hidden md:flex items-center space-x-4">
          <button className="bg-[#6D45F1] px-5 py-2.5 rounded-lg text-lg font-medium">Sign up</button>
          <button className="bg-white text-black px-5 py-2.5 rounded-lg text-lg font-medium">Log in</button>
        </div>
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
          </header>

      <main className="flex flex-col items-center justify-center text-center py-16 md:py-0 px-4">
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold leading-tight max-w-4xl font-montserrat">
          A new era
          <br />
          of imagination
        </h1>
        <p className="text-xl md:text-2xl mt-8 max-w-2xl">
          Discover a whole new world of skills and tools designed to put your
          imagination to work.
        </p>
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6 mt-12">
          <button className="bg-white text-black px-10 py-4 rounded-lg text-xl font-semibold shadow-lg">
            Start designing for free
          </button>
          <button className="bg-gray-800 bg-opacity-50 px-10 py-4 rounded-lg text-xl font-semibold">
            Explore our launches
          </button>
        </div>
      </main>

      <footer className="relative w-full h-48 md:h-64">
        <div className="absolute bottom-0 left-0 w-full h-full">
          <div className="absolute bottom-10 left-1/4 w-16 h-16 bg-[#A055FF] rounded-lg transform -rotate-12"></div>
          <div className="absolute bottom-16 left-1/3 w-20 h-20 bg-[#FF55A0] rounded-full transform rotate-12"></div>
          <div className="absolute bottom-5 left-1/2 w-24 h-12 bg-[#00C4CC] rounded-t-xl flex items-center justify-center text-black font-bold text-2xl">
            T
          </div>
          <div className="absolute bottom-12 right-1/3 w-16 h-16 bg-[#FFD700] rounded-lg transform rotate-6"></div>
          <div className="absolute bottom-8 right-1/4 w-24 h-24 bg-[#4B38D3] rounded-full transform -rotate-6 flex items-center justify-center">
            <div className="w-12 h-12 bg-white rounded-full"></div>
          </div>
          <div className="absolute bottom-0 right-1/4 w-32 h-16 bg-[#6D45F1] transform skew-x-12">
            <div className="absolute top-0 left-0 w-1/2 h-full bg-[#A055FF] transform -skew-x-12"></div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CanvaPage;