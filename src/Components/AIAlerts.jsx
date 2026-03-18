import React from 'react'
import {alerts} from '../assets/alerts.js'

const alertStyle = {
  warning: "bg-yellow-500/10 border-yellow-500/20",
  danger: "bg-red-500/10 border-red-500/20",
  info: "bg-blue-500/10 border-blue-500/20",
};

const AIAlerts = () => {
  return (
    <div className="bg-[#0B1A2B] text-white p-10 pt-24">
      
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-semibold mb-4">
          AI-Powered Restaurant Financial Reports & Alerts
        </h2>
        <p className="text-gray-400 text-sm md:text-base">
          You don't need to be an accountant. Our AI bookkeeping tells you what
          needs attention, turning complex data into simple, actionable alerts.
        </p>
      </div>

      {/* Alerts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {alerts.map((alert, i) => (
          <div
            key={i}
            className={`p-5 rounded-xl border ${alertStyle[alert.type]} backdrop-blur-sm`}
          >

            {alert.type === "info" ? 
                <div className="w-10 h-10 mb-3 text-2xl rounded-lg flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-lightbulb w-8 h-8 text-blue-600"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>
                </div> : 
                <div className="w-10 h-10 mb-3 text-2xl rounded-lg flex items-center justify-center">
                ⚠
                </div>
            }

            <h3 className="text-lg font-semibold mb-2">
              {alert.title}
            </h3>

            <p className="text-gray-400 text-sm mb-2">
              <span className="text-gray-300 font-medium">Reason: </span>
              {alert.reason}
            </p>

            <p className="text-gray-400 text-sm">
              <span className="text-gray-300 font-medium">Recommendation: </span>
              {alert.action}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIAlerts;