import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { User } from "lucide-react";
import logo from "../../../assets/images/logo-transparent.png";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/admin" },
  { label: "Calendar", href: "/admin/calendar" },
  { label: "Event & Promotion", href: "/admin/event-promotion" },
];

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/");
  };

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    navigate(href);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between py-3 md:py-4">
        {/* LOGO */}
        <div className="flex items-center gap-3">
          <div className="h-10 md:h-12">
            <img src={logo} alt="Logo" className="h-full object-contain" />
          </div>
          <div className="flex flex-col text-white">
            <span className="font-bold text-lg md:text-xl">SouthEast Point Group</span>
            <span className="text-sm md:text-base">TOUR & TRANSPORT</span>
          </div>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.href;
            return (
              <a
                key={index}
                href={item.href}
                onClick={(e) => handleNavigation(e, item.href)}
                className={`px-3 py-1 rounded-md transition-colors ${
                  isActive
                    ? "bg-[#EAB308] text-black font-semibold hover:text-white"
                    : "text-gray-300 hover:text-[#EAB308]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* LOGOUT BUTTON */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-neutral-700 hover:bg-neutral-600 text-white px-3 py-1.5 rounded-md font-medium text-sm transition-colors border-none"
          >
            <User className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
