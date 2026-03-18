import React from "react";

const reports = [
  "Daily Sales Report",
  "Item-wise Profitability",
  "Food Cost Report",
  "Inventory Consumption"
];

const Reports = () => {
  return (
    <div className="bg-[#0B1A2B] text-white p-10 pt-24">
      
      <div className="flex flex-col lg:flex-row gap-10 items-center">
        
        {/* LEFT SIDE */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          
          <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-4">
            Reports Designed for Restaurant Owners, Not Accountants
          </h2>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Our restaurant software generates reports that are actionable and
            easy to understand. Get the data you need to make decisions without
            getting lost in accounting jargon.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 bg-[#0F2236] p-6 rounded-xl border border-gray-800">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {reports.map((report, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-[#11243A] hover:bg-[#16314D] transition p-4 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 flex items-center justify-center text-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" 
                    stroke-linecap="round" stroke-linejoin="round" 
                    class="lucide lucide-file-text w-5 h-5 text-primary">
                        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                        <path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path>
                        <path d="M16 13H8"></path><path d="M16 17H8"></path>
                    </svg>
                  </div>

                  <span className="text-sm">{report}</span>
                </div>

                <div className="w-6 h-6 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                   stroke-linecap="round" stroke-linejoin="round" 
                   class="lucide lucide-download w-4 h-4 ml-auto text-muted-foreground">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" x2="12" y1="15" y2="3"></line>
                  </svg>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
};

export default Reports;