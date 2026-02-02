"use client";

import { useState } from "react";

export default function DashboardMobileList({
  open,
  mobile,
  oncancelclick3
}) {
  const [search, setSearch] = useState("");

  const mobiles = mobile.split(",");

  const filteredMobiles = mobiles.filter(num =>
    num.includes(search)
  );

  const onCancel = () => {

    oncancelclick3();

  }

  return (

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl p-6 animate-fadeIn w-[1050px] max-h-[90vh]
    overflow-y-auto">

    <div className="max-w-4xl mx-auto p-4">
      
      {/* Search Box */}
      <input
        type="text"
        placeholder="Search mobile number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-black"
      />

      {/* Mobile Boxes */}
      <div className="grid grid-cols-6 gap-4">
        {filteredMobiles.map((num, index) => (
          <div
            key={index}
            className="border rounded-lg p-3 text-center bg-gray-50 hover:bg-blue-50 transition text-black"
          >
            {num}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredMobiles.length === 0 && (
        <p className="text-center text-gray-500 mt-4">
          No numbers found
        </p>
      )}
    </div>

     <div className="flex justify-end gap-3 mt-10">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border hover:bg-gray-100 text-black"
          >
            Cancel
          </button>
        </div>

    </div>
    </div>
  );
}
