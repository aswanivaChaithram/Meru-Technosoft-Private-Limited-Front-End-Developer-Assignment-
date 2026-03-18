import React from 'react'

const Comparison = () => {
  return (
    <section className="bg-slate-950 text-white py-20 px-6">

      <div className="max-w-7xl mx-auto">

        {/* HEADER (CENTER) */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
            Why Generic Accounting Software Fails at Restaurant Bookkeeping
          </h2>

          <p className="text-gray-400 mt-4 text-sm md:text-base">
            Traditional bookkeeping for restaurants often misses the key operational details you need. 
            Here’s why HelloBooks.ai's restaurant accounting software is different.
          </p>
        </div>

        {/* COMPARISON */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">

          {/* LEFT - GENERIC */}
          <div className="bg-slate-900/60 border border-white/5 rounded-xl p-6">

            <p className="text-sm text-gray-400 mb-5 font-medium">
              Generic Accounting
            </p>

            <div className="space-y-4">

              {[
                "No real-time order tracking",
                "No food cost visibility",
                "No dine-in vs delivery insights",
                "No inventory alerts",
                "No top-selling item tracking",
                "No daily performance snapshot",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-red-400 text-sm mt-[2px]">✕</span>
                  <p className="text-sm text-gray-300">{item}</p>
                </div>
              ))}

            </div>

          </div>

          {/* RIGHT - HELLOBOOKS */}
          <div className="bg-slate-900/60 border border-green-500/20 rounded-xl p-6">

            <p className="text-sm text-green-400 mb-5 font-medium">
              HelloBooks.ai (Restaurant-First)
            </p>

            <div className="space-y-4">

              {[
                "Track today’s orders in real time",
                "Monitor food cost % automatically",
                "Dine-in vs delivery revenue insights",
                "Get low inventory alerts instantly",
                "Identify top-selling menu items",
                "Daily performance snapshot at a glance",
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-green-400 text-sm mt-[2px]">✓</span>
                  <p className="text-sm text-gray-200">{item}</p>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Comparison