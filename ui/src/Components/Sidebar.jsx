import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, User, Settings, LogOut } from "lucide-react";
import { PawPrint } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="h-screen sticky top-0 w-1/12 min-w-[80px] bg-gradient-to-b from-indigo-900 to-indigo-800 text-white flex flex-col py-6 shadow-xl">
      {/* Logo Area */}
      <div className="mb-10 flex flex-col items-center justify-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm shadow-inner">
          <PawPrint size={24} />
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex flex-col gap-8 items-center mt-10">
        <Link to="/dashboard">
          <LayoutDashboard size={24} />
        </Link>
        {/* <Link to="/profile">
          <User size={24} />
        </Link> */}
        <Link to="/settings">
          <Settings size={24} />
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
