import React from "react";
import logo from '../assets/Logo_dark.avif'
import flag from '../assets/flag.jpeg'

const Navbar = () => {
  return (
    <nav className="w-full bg-slate-900 text-white px-14 py-4 flex items-center justify-between">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-3">
        <div className="w-40 h-8 cursor-pointer">
            <img src={logo} alt="" />
        </div>
      </div>

      {/* CENTER NAV LINKS */}
      <div className="flex items-center gap-1.5 bg-[#1e293b]/70 backdrop-blur-lg px-3 py-1 rounded-full border border-white/14 shadow-sm">

        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer">
            Features
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6"></path>
            </svg>
        </div>

        {/* Partners */}
        <div className="px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer">
            Partners
        </div>

        {/* Pricing */}
        <div className="px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer">
            Pricing
        </div>

        {/* Tools */}
        <div className="px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer">
            Tools
        </div>

        {/* Industries */}
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer">
            Industries
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6"></path>
            </svg>
        </div>

        {/* Resources */}
        <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer">
            Resources
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6"></path>
            </svg>
        </div>

        {/* Blogs */}
        <div className="px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer">
            Blogs
        </div>

    </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">

        <button className="text-sm text-blue-500 font-bold px-3 py-1 rounded-full border border-white/20
         hover:bg-slate-800 transition cursor-pointer">
          Sign In
        </button>

        <button className="bg-blue-500 text-white text-sm font-bold px-4 py-2 rounded-full hover:bg-blue-600 transition cursor-pointer">
          Start 30-Day Free Trial
        </button>

        <div className="flex items-center justify-center w-10 h-10 rounded-xl border border-white/20 hover:bg-slate-800 transition cursor-pointer">
            <i class="fa-regular fa-moon"></i>
        </div>

        <div className="flex items-center justify-center w-10 h-10 rounded-xl border border-white/20 hover:bg-slate-800 transition cursor-pointer">
            <i class="fa-regular fa-file-lines"></i>
        </div>

        <div className="flex items-center justify-between gap-1 w-10 h-10 rounded-xl border border-white/20 hover:bg-slate-800 transition cursor-pointer">
            <img src={flag} alt="" className="w-5 h-5 rounded-md" />
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6"></path>
            </svg>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;