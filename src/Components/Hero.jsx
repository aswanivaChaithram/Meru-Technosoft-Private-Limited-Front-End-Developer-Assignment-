import React from "react";
import revenue from '../assets/revenue.png'
import order from '../assets/order.png'

const Hero = () => {
  return (
    <section className="w-full bg-slate-900 text-white px-6 md:px-8 py-16 flex flex-col md:flex-row items-center justify-between gap-10">

      {/* LEFT SIDE */}
      <div className="w-full md:max-w-3xl space-y-5 md:mt-[-4%]">
        
        <p className="text-xs font-semibold border border-blue-400 text-blue-500 rounded-full px-3 py-1 w-fit">
          Restaurant-First Bookkeeping
        </p>

        <h1 className="text-3xl md:text-5xl font-semibold leading-tight font-serif">
          Restaurant Bookkeeping That Understands Orders, Food Cost & Margins
        </h1>

        <p className="text-gray-400 text-base md:text-lg">
          HelloBooks.ai automates restaurant bookkeeping by connecting sales, menu items, inventory, expenses, 
          and AI insights—so owners see profit leaks daily, not after month-end. 
          Our restaurant bookkeeping software tracks sales, food cost, and margins 
          in real time.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <button className="border border-white/20 px-5 py-2.5 rounded-md font-medium
           bg-blue-500 hover:bg-blue-600 transition cursor-pointer">
            Book a Demo
          </button>

          <button className="font-medium px-5 py-2.5 rounded-md hover:bg-blue-500
          border border-white/20 text-white transition cursor-pointer">
            Start Free Trial
          </button>
        </div>

        <p className="text-gray-400 font-medium text-xs md:text-sm">
          LIVE-STYLE MOTION MOCKUP · MULTI-OUTLET REVENUE, FOOD COST & CHANNEL MIX
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-[660px] bg-slate-900 border border-white/10 rounded-xl shadow-xl overflow-hidden">

        <div className="p-4 md:p-6 pb-4">
          <div className="flex items-start justify-between">

            <div className="flex items-center gap-3">
              <div className="bg-green-600 text-white text-xs font-semibold px-2 py-1 rounded-md">
                SR
              </div>

              <div>
                <p className="text-sm font-medium text-white">
                  Spice Route Kitchen
                </p>
                <p className="text-xs text-gray-400">
                  Live outlet dashboard · demo data
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-2 py-1 rounded-full border border-green-500/30 bg-green-500/10">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span className="text-xs text-green-400">Live</span>
              </div>

              <p className="text-xs text-gray-400 hidden sm:block">
                Dinner service · 7:45 PM
              </p>
            </div>

          </div>
        </div>

        <div className="border-t border-white/10"></div>

        {/* BOTTOM SECTION */}
        <div className="bg-slate-950 p-4 md:p-6">

          <div className="flex flex-col md:flex-row gap-6">

            <div className="flex-1">

              <div className="flex items-center justify-between text-sm">
                <p className="text-gray-300 font-bold">
                  7-DAY REVENUE <br /> TREND
                </p>

                <div className="text-xs text-gray-400">
                  <p>
                    <span className="text-green-400 font-medium">
                      +12.4% vs last week
                    </span>{" "}
                    · Food cost
                  </p>
                  <span>32.1%</span>
                </div>
              </div>

              <div className="flex items-baseline gap-2 mt-2">
                <h2 className="text-xl md:text-2xl font-semibold text-white">
                  ₹4,41,400
                </h2>
                <span className="text-xs text-gray-400">
                  last 7 days
                </span>
              </div>

              <div className="mt-6 md:mt-10 h-[100px] w-full rounded-lg border border-white/5 
              flex items-center justify-center text-xs text-gray-500">
                <img src={revenue} alt="" className="h-[140px] md:h-[260px]" />
              </div>

            </div>

            {/* RIGHT (SERVICE) */}
            <div className="flex-1">

              <div className="flex justify-between items-start">
                <p className="text-gray-300 font-bold">
                  TODAY'S SERVICE <br /> AT A GLANCE
                </p>

                <div className="text-xs text-gray-400">
                  <p>78 covers</p>
                  <p>₹72,800 revenue</p>
                </div>
              </div>

              {/* GRID 1 */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">

                <div className="bg-slate-900/60 rounded-lg p-3 md:p-4 border border-white/5">
                  <p className="text-xs text-gray-400">Dine-in</p>
                  <h3 className="text-sm md:text-lg font-semibold mt-1 text-white">
                    ₹42,000
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    58% of revenue
                  </p>
                </div>

                <div className="bg-slate-900/60 rounded-lg p-3 md:p-4 border border-white/5">
                  <p className="text-xs text-gray-400">Delivery</p>
                  <h3 className="text-sm md:text-lg font-semibold mt-1 text-white">
                    ₹18,000
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    34% of revenue
                  </p>
                </div>

                <div className="bg-slate-900/60 rounded-lg p-3 md:p-4 border border-white/5">
                  <p className="text-xs text-gray-400">Takeaway</p>
                  <h3 className="text-sm md:text-lg font-semibold mt-1 text-white">
                    ₹5,800
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    8% of revenue
                  </p>
                </div>

              </div>

              {/* GRID 2 */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">

                <div className="bg-slate-900/60 rounded-lg p-3 md:p-4 border border-white/5">
                  <p className="text-xs text-gray-400">Food Cost %</p>
                  <h3 className="text-sm md:text-lg font-semibold mt-1 text-white">
                    31%
                  </h3>
                </div>

                <div className="bg-slate-900/60 rounded-lg p-3 md:p-4 border border-white/5">
                  <p className="text-xs text-gray-400">Top Item</p>
                  <h3 className="text-xs md:text-sm font-medium mt-1 text-white">
                    Margherita Pizza
                  </h3>
                </div>

                <div className="bg-slate-900/60 rounded-lg p-3 md:p-4 border border-white/5">
                  <p className="text-xs text-gray-400">Low Stock</p>
                  <h3 className="text-xs md:text-sm font-medium mt-1 text-red-400">
                    Cheese
                  </h3>
                </div>

              </div>

              {/* GRAPH */}
              <div className="mt-4 h-[80px] md:h-[90px] rounded-lg bg-slate-800/50 border border-white/5 
              flex items-center justify-center text-xs text-gray-500">
                <img src={order} alt="" className="h-[80px] md:h-[100px] w-full object-contain"/>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;