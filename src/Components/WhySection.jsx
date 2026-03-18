import React from "react";

const WhySection = () => {
  return (
    <section className="bg-slate-900 text-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center max-w-full mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight font-serif">
            Why Generic Accounting Software Fails at Restaurant Bookkeeping
          </h2>

          <p className="text-gray-400 mt-4 text-sm md:text-base">
            Traditional bookkeeping for restaurants often misses the key operational details you need. <br /> 
            Here's why HelloBooks.ai's restaurant accounting software is different.
          </p>
        </div>

        <div className="mt-16 space-y-20">

          {/* ================= GENERIC SECTION ================= */}
          <div>

            <h3 className="text-2xl font-semibold text-red-400 mb-10">
              Generic Accounting
            </h3>

            <div className="flex flex-col lg:flex-row gap-20">

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">

                {[
                  "No real-time order tracking",
                  "No food cost visibility",
                  "No dine-in vs delivery insights",
                  "No inventory alerts",
                  "No top-selling item tracking",
                  "No daily performance snapshot",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-slate-900/60 border border-white/5 rounded-lg p-5 hover:bg-slate-800 transition"
                  >
                    <p className="text-sm text-gray-300 flex items-start gap-2">
                      <span>✖</span>
                      {item}
                    </p>
                  </div>
                ))}

              </div>

              <div className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-md bg-slate-900/60 border border-white/10 rounded-xl p-6">

                  <p className="text-sm font-medium text-white mb-4">
                    Generic Dashboard preview
                  </p>

                  <div className="space-y-3">
                    <div className="h-3 bg-slate-700 rounded w-3/4"></div>
                    <div className="h-3 bg-slate-700 rounded w-1/2"></div>
                    <div className="h-3 bg-slate-700 rounded w-5/6"></div>

                    <div className="h-20 bg-slate-800 rounded mt-4"></div>

                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <div className="h-10 bg-slate-800 rounded"></div>
                      <div className="h-10 bg-slate-800 rounded"></div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* ================= HELLOBOOKS SECTION ================= */}
          <div>

            <h3 className="text-2xl font-semibold text-green-400 mb-10">
              HelloBooks.ai (Restaurant-First)
            </h3>

            <div className="flex flex-col lg:flex-row gap-20">

              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">

                {[
                  "Track orders in real time",
                  "Monitor food cost % automatically",
                  "View dine-in vs delivery insights",
                  "Get instant low inventory alerts",
                  "Identify top-selling items",
                  "Daily performance snapshot",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-slate-900/60 border border-green-500/20 rounded-lg p-5 hover:bg-slate-800 transition"
                  >
                    <p className="text-sm text-gray-200 flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      {item}
                    </p>
                  </div>
                ))}

              </div>

              {/* RIGHT - CLEAN DASHBOARD */}
              <div className="flex-1 flex items-center justify-center">

                <div className="w-full max-w-md bg-slate-900/60 border border-green-500/20 rounded-xl p-6">

                  {/* HEADER */}
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-sm font-medium text-white">
                      Live Dashboard preview
                    </p>
                    <span className="text-xs text-green-400 flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Live
                    </span>
                  </div>

                  {/* METRICS */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-800 rounded p-3">
                      <p className="text-xs text-gray-400">Orders</p>
                      <h4 className="text-lg font-semibold">210</h4>
                    </div>

                    <div className="bg-slate-800 rounded p-3">
                      <p className="text-xs text-gray-400">Revenue</p>
                      <h4 className="text-lg font-semibold">₹72.8K</h4>
                    </div>

                    <div className="bg-slate-800 rounded p-3">
                      <p className="text-xs text-gray-400">Food Cost</p>
                      <h4 className="text-lg font-semibold">31%</h4>
                    </div>

                    <div className="bg-slate-800 rounded p-3">
                      <p className="text-xs text-gray-400">Top Item</p>
                      <h4 className="text-sm font-medium">Pizza</h4>
                    </div>
                  </div>

                  {/* GRAPH */}
                  <div className="h-24 bg-slate-800 rounded mt-4 flex items-center justify-center text-xs text-gray-500">
                    Revenue Chart
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default WhySection;