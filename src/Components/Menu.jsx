import React from "react";
import { menuData } from "../assets/menudata.js";

const categoryStyle = {
  Star: "text-green-400 bg-green-500/10",
  Low: "text-red-400 bg-red-500/10",
  Average: "text-yellow-400 bg-yellow-500/10",
};

const Menu = () => {
  return (
    <div className="bg-[#0B1A2B] text-white p-10 pt-36 md:mt-[-220px]">

      <div className="flex flex-col-reverse lg:flex-row gap-10 items-center">

        {/* Left Side */}
        <div className="w-full lg:w-1/2 bg-[#0F2236] p-5 rounded-xl border border-gray-800">

          <h2 className="text-lg md:text-xl font-semibold mb-1">
            Menu Profitability
          </h2>
          <p className="text-gray-400 mb-4 text-xs md:text-sm">
            Demonstration Data
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-xs md:text-sm">

              <thead>
                <tr className="text-gray-400 border-b border-gray-700">
                  <th className="text-left py-2">Item</th>
                  <th className="text-left">Orders</th>
                  <th className="text-left">Revenue</th>
                  <th className="text-left">Cost</th>
                  <th className="text-left">Profit</th>
                  <th className="text-left">Category</th>
                </tr>
              </thead>

              <tbody>
                {menuData.map((m, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-800 hover:bg-[#11243A] transition"
                  >
                    <td className="py-3 font-medium">{m.item}</td>

                    <td>{m.orders}</td>

                    <td>₹{m.revenue.toLocaleString()}</td>

                    <td className="text-red-400">
                      ₹{m.cost.toLocaleString()}
                    </td>

                    <td className="text-green-400 font-medium">
                      ₹{m.profit.toLocaleString()}
                    </td>

                    <td>
                      <span
                        className={`px-2 py-1 rounded-full text-[10px] md:text-xs font-medium ${categoryStyle[m.category]}`}
                      >
                        {m.category === "Star" && "⭐ Star"}
                        {m.category === "Low" && "❗ Low"}
                        {m.category === "Average" && "⚖ Avg"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          
          <h3 className="text-3xl md:text-4xl text-center md:text-left font-semibold leading-tight font-serif mb-4">
            Menu-Level Bookkeeping and Profitability Tracking
          </h3>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Go beyond just sales numbers. With restaurant margin analysis,
            every menu item is linked to ingredient costs, giving you a
            precise profit margin per dish. Identify your most profitable
            items and spot those that are silently eroding your bottom line.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Menu;