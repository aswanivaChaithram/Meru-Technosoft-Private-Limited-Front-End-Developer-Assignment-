import React from "react";

const Benifits = () => {
  return (
    <div className="bg-slate-900 text-white px-6 md:px-10 pt-24">
      
      {/* Heading */}
      <h2 className="text-center text-3xl md:text-4xl font-serif font-bold mb-16 leading-snug">
        Why HelloBooks.ai is the Best Bookkeeping Software for Restaurants
      </h2>

      {/* Content Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* LEFT SIDE */}
        <div className="space-y-6 text-center font-semibold">
          
          <p className="text-red-500 text-lg">
            NOT generic accounting
          </p>

          <p className="text-red-500 text-lg">
            NOT a POS replacement
          </p>

          <p className="text-red-500 text-lg">
            NOT spreadsheet-driven
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6 text-center font-semibold">
          
          <p className="text-green-500 text-lg">
            IS restaurant-aware bookkeeping
          </p>

          <p className="text-green-500 text-lg">
            IS AI-powered insights
          </p>

          <p className="text-green-500 text-lg">
            IS built for daily operations
          </p>

        </div>

      </div>

      <p className="text-center text-white font-bold max-w-3xl mx-auto mt-10 leading-relaxed">
        HelloBooks.ai is restaurant bookkeeping software—not generic accounting—designed to give
        owners daily financial clarity using AI.
      </p>

    </div>
  );
};

export default Benifits;