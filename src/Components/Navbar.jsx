import React, { useState } from "react";
import logo from "../assets/Logo_dark.avif";
import flag from "../assets/flag.jpeg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <nav className="w-full bg-slate-900 text-white px-6 md:px-14 py-4 flex items-center justify-between">

        <div className="w-40 h-8 cursor-pointer">
          <img src={logo} alt="logo" />
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-1.5 bg-[#1e293b]/70 backdrop-blur-lg px-3 py-1 rounded-full border border-white/14 shadow-sm"> 
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer"> Features 
               <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"> <path d="m6 9 6 6 6-6"></path> 
            </svg> 
            </div> 
            <div className="px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer"> Partners </div> 
            <div className="px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer"> Pricing </div>
            <div className="px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer"> Tools </div> 
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer"> Industries 
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"> 
              <path d="m6 9 6 6 6-6"></path> </svg> </div> <div className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer"> Resources 
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"> <path d="m6 9 6 6 6-6"></path> </svg> 
            </div>
            <div className="px-2.5 py-1 rounded-full text-[13px] font-medium text-gray-400 hover:bg-white/10 transition cursor-pointer"> Blogs 
            </div>
         </div>

        {/* RIGHT SIDE DESKTOP */}
        <div className="hidden md:flex items-center gap-4">

          <button className="text-sm text-blue-500 font-bold px-3 py-1 rounded-full border border-white/20 hover:bg-slate-800 transition">
            Sign In
          </button>

          <button className="bg-blue-500 text-white text-sm font-bold px-4 py-2 rounded-full hover:bg-blue-600 transition">
            Start 30-Day Free Trial
          </button>

          <div className="w-10 h-10 flex items-center justify-center border border-white/20 rounded-xl hover:bg-slate-800 cursor-pointer">
            🌙
          </div>

          <div className="flex items-center gap-1 w-10 h-10 border border-white/20 rounded-xl justify-center hover:bg-slate-800 cursor-pointer">
            <img src={flag} alt="" className="w-5 h-5 rounded-md" />
          </div>

        </div>

        {/* MOBILE MENU ICON */}
        <div
          className="md:hidden flex items-center justify-center w-10 h-10 border border-white/5 rounded-xl cursor-pointer hover:bg-slate-800"
          onClick={() => setIsOpen(true)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <line x1="4" x2="20" y1="6" y2="6"></line>
            <line x1="4" x2="20" y1="12" y2="12"></line>
            <line x1="4" x2="20" y1="18" y2="18"></line>
          </svg>
        </div>

      </nav>

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 left-0 h-full bg-slate-900 z-50 transform transition-transform duration-300 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} w-[75%] sm:w-[40%] md:w-[30%] p-5`}
      >

        <div className="flex items-center justify-between">
          <img src={logo} alt="logo" className="w-32" />

          <button
            onClick={() => setIsOpen(false)}
            className="text-xl cursor-pointer"
          >
            ✖
          </button>
        </div>

        <hr className="border-white/5 my-4" />

        <div className="flex flex-col">

          {["Features", "Partners", "Pricing", "Tools", "Industries", "Resources", "Blogs"].map((item) => (
            <div
              key={item}
              className="w-full py-3 text-sm text-gray-300 border-b border-white/5 cursor-pointer hover:bg-slate-800 px-2 rounded"
            >
              {item}
            </div>
          ))}

        </div>

        <hr className="border-white/5 my-4" />

        <div className="flex items-center justify-between mb-4">
          <div className="cursor-pointer">🌙</div>
          <img src={flag} alt="" className="w-5 h-5 rounded-md cursor-pointer" />
        </div>

        <button className="w-full bg-blue-500 text-white py-2 rounded-full font-semibold mb-3 hover:bg-blue-600 transition">
          Start 30-Day Free Trial
        </button>

        <button className="w-full bg-white text-blue-500 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
          Sign In
        </button>

      </div>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Navbar;