import React from "react";

const Chart = () => {
  return (
    <div className="bg-[#0B1A2B] text-white p-10 pt-24 flex flex-col items-center justify-center">
      
      {/* HEADING */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-4">
          A Restaurant-Specific Chart of Accounts
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          Generic charts of accounts don't make sense for restaurants. Our
          pre-built, customizable restaurant chart of accounts ensures your
          reports are clear and match your operational reality.
        </p>
      </div>

      {/* Conatiner Card */}
      <div className="bg-slate-900/60 border border-green-500/20 w-full md:w-4xl rounded-xl p-6 md:p-8">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div>
            <h3 className="text-lg font-semibold mb-4">Revenue</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>• Dine-in Sales</li>
              <li>• Takeaway Sales</li>
              <li>• Delivery Fees</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              Cost of Goods Sold
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                • Food Cost
              </li>
              <li>
                • Beverage Cost    
              </li>
              <li>
                • Packaging Cost             
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">
              Operating Expenses
            </h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                • Delivery Platform Commission
              </li>
              <li>
                • Kitchen Staff Payroll
              </li>
              <li>• Equipment Maintenance</li>
              <li>• Food Spoilage</li>
              <li>• Rent</li>
              <li>• Utilities</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Chart;