import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-8 flex items-center justify-between pointer-events-none">
      {/* Left side Logo + Icon */}
      <div className="flex items-center gap-4 pointer-events-auto">
        <button className="w-12 h-12 bg-[#1a1814]/80 backdrop-blur-md rounded-full flex items-center justify-center border border-[#b8a88a]/30 hover:bg-[#b8a88a]/20 transition-colors shadow-lg">
          <img src="/icon-artisun.png" alt="Icon" className="w-5 h-5 object-contain opacity-80" />
        </button>
      </div>

      {/* Center Pill */}
      <div className="absolute left-1/2 -translate-x-1/2 pointer-events-auto bg-[#1a1814]/80 backdrop-blur-md rounded-full pl-8 pr-2 py-2 hidden md:flex items-center gap-8 border border-[#b8a88a]/30 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-8 text-[#efeeed] font-mulish text-[11px] tracking-[0.2em] uppercase">
          <a href="#" className="hover:text-[#b8a88a] transition-colors">Home</a>
          <a href="#" className="hover:text-[#b8a88a] transition-colors">Products</a>
          <a href="#" className="hover:text-[#b8a88a] transition-colors flex items-center gap-2">
            About
            <svg className="w-3 h-3 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>
        
        <button className="border border-[#b8a88a]/50 rounded-full px-6 py-3 uppercase tracking-[0.2em] text-[11px] font-mulish text-[#efeeed] hover:bg-[#efeeed] hover:text-[#0a0806] transition-colors duration-300">
          Contact us
        </button>
      </div>

      {/* Right side Cart Icon */}
      <div className="flex items-center gap-4 pointer-events-auto">
        <button className="w-12 h-12 bg-[#1a1814]/80 backdrop-blur-md rounded-full flex items-center justify-center border border-[#b8a88a]/30 hover:bg-[#b8a88a]/20 transition-colors shadow-lg">
          <svg className="w-5 h-5 text-[#efeeed] opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
