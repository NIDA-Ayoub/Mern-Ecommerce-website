import React from "react";

export const DashboardCard = ({ title, count, icon }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-500 text-lg">{title}</h2>

          <p className="text-4xl font-bold mt-3">
            {count}
          </p>
        </div>

        <div className="text-5xl">
          {icon}
        </div>
      </div>
    </div>
  );
};