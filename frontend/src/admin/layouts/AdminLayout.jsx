import React from "react";
import { Outlet } from "react-router-dom";
import { AdminSidebar } from "../components/AdminSidebar";

export const AdminLayout = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Fixed Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="ml-72 min-h-screen p-8">
        <Outlet />
      </main>
    </div>
  );
};