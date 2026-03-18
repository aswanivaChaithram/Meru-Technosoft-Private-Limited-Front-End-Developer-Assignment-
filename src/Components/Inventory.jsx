import React from 'react'
import {inventoryData} from '../assets/inventorydata'

const reorderStyle = {
  Low: "text-red-400 bg-red-500/10",
  Normal: "text-green-400 bg-green-500/10",
};

const Inventory = () => {
  return (
    <div className="bg-[#0B1A2B] text-white p-10 pt-26">

      <div className="flex flex-col lg:flex-row gap-10 items-center">
        
        {/* LEFT SIDE CONTENT */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          
          <h3 className="text-3xl md:text-4xl text-center md:text-left font-semibold leading-tight font-serif mb-4">
            Inventory & Food Cost Accounting for Restaurants
          </h3>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Our restaurant bookkeeping with inventory automatically deducts
            ingredients as orders are placed. This provides daily food cost
            visibility, helps reduce wastage and pilferage, and enables
            smarter re-ordering decisions. Connect your restaurant food cost
            tracking to your actual sales.
          </p>
        </div>

        {/* RIGHT SIDE TABLE */}
        <div className="w-full lg:w-1/2 bg-[#0F2236] p-5 rounded-xl border border-gray-800">
          
          <h2 className="text-lg md:text-xl font-semibold mb-1">
            Inventory Consumption
          </h2>
          <p className="text-gray-400 mb-4 text-xs md:text-sm">
            Demonstration Data
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs md:text-sm">
              
              <thead>
                <tr className="text-gray-400 border-b border-gray-700">
                  <th className="text-left py-2">Ingredient</th>
                  <th className="text-left">Opening</th>
                  <th className="text-left">Used</th>
                  <th className="text-left">Wastage</th>
                  <th className="text-left">Closing</th>
                  <th className="text-left">Cost</th>
                  <th className="text-left">Reorder</th>
                </tr>
              </thead>

              <tbody>
                {inventoryData.map((item, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-800 hover:bg-[#11243A] transition"
                  >
                    <td className="py-3 font-medium">
                      {item.ingredient}
                    </td>

                    <td>{item.opening}</td>

                    <td>{item.used}</td>

                    <td className="text-yellow-400">
                      {item.wastage}
                    </td>

                    <td>{item.closing}</td>

                    <td className="text-red-400">
                      ₹{item.cost.toLocaleString()}
                    </td>

                    <td>
                      <span
                        className={`px-2 py-1 rounded-full text-[10px] md:text-xs font-medium ${reorderStyle[item.reorder]}`}
                      >
                        {item.reorder === "Low" && "🔴 Low"}
                        {item.reorder === "Normal" && "🟢 Normal"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs md:text-sm">
            <p className="text-red-400 font-medium">
              🔴 Cheese stock running low
            </p>
            <p className="text-gray-400">
              Recommended reorder: 10kg
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Inventory;