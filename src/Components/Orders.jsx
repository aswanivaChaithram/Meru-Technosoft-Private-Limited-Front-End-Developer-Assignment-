import React, { useState } from 'react'
import {orders} from '../assets/orderdata.js'

const Orders = () => {
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredOrders = orders.filter((order) => {
    const typeMatch = typeFilter === "All" || order.type === typeFilter;
    const statusMatch = statusFilter === "All" || order.status === statusFilter;
    return typeMatch && statusMatch;
  });

  const statusStyle = {
    Paid: "text-green-400 bg-green-500/10",
    Pending: "text-yellow-400 bg-yellow-500/10",
    Cancelled: "text-red-400 bg-red-500/10",
  };

  return (
    <div className="min-h-screen bg-[#0b1a2b] text-white px-10 pt-14">
      <div className="max-w-8xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-3xl md:text-4xl text-center md:text-left font-semibold leading-tight font-serif mb-4">
            Sales & Order Tracking for Dine-In, Takeaway & Delivery
          </h1>
          <p className="text-gray-400">
            Our restaurant sales tracking system gives you a clear picture of your daily operations. Reconcile cash vs. online payments and track sales to ensure every rupee is accounted for.
          </p>
        </div>

        {/* RIGHT TABLE */}
        <div className="bg-[#0f2236] border border-white/10 rounded-xl p-6 w-full">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg font-semibold">Daily Orders</h3>
              <p className="text-xs text-gray-400">Demonstration Data</p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">

              <button
                onClick={() => {
                  setTypeFilter("All");
                  setStatusFilter("All");
                }}
                className="px-3 py-1 rounded-md bg-slate-800 text-gray-300 hover:bg-slate-700 cursor-pointer"
              >
                All
              </button>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-1 rounded-md bg-slate-800 text-gray-300 hover:bg-slate-700 cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="Dine-in">Dine-in</option>
                <option value="Delivery">Delivery</option>
                <option value="Takeaway">Takeaway</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-1 rounded-md bg-slate-800 text-gray-300 hover:bg-slate-700 cursor-pointer"
              >
                <option value="All">All Status</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead className="text-gray-400 border-b border-white/10">
                <tr>
                  <th className="py-2 text-left">Order ID</th>
                  <th className="text-left">Type</th>
                  <th className="text-left">Payment</th>
                  <th className="text-left">Amount</th>
                  <th className="text-left">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((o, i) => (
                  <tr
                    key={i}
                    className="border-b border-white/5 hover:bg-slate-800/40 transition"
                  >
                    <td className="py-3">{o.id}</td>
                    <td>{o.type}</td>
                    <td className="text-gray-300">{o.payment}</td>
                    <td>₹{o.amount}</td>
                    <td>
                      <span className={`text-xs px-2 py-1 rounded ${statusStyle[o.status]}`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;
