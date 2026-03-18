import React from "react";

const Bottom = () => {
  return (
    <footer className="bg-slate-900 text-white">

      {/* DIVIDER */}
      <div className="px-6">
        <hr className="border-slate-800/60" />
      </div>

      {/* COPYRIGHT */}
      <div className="py-6 text-center">
        <p className="text-xs text-gray-400">
          © 2026 HelloBooks.ai, All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Bottom;