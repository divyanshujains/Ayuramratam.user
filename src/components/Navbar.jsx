import React, { useState } from "react";
import { MapPin, Home, User, Leaf, Search, ChevronDown, Filter } from "lucide-react";

const Navbar = ({ onFilterChange }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <Leaf className="w-8 h-8 text-green-600" />
        <span className="font-bold text-xl text-gray-800">MyApp</span>
      </div>

      {/* Search Bar */}
      <div className="flex-1 px-6">
        <div className="relative max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search Panchakarma centers..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-6 relative">
       

        {/* Filter Button */}
        <div className="relative">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 px-3 py-2 border rounded-full text-gray-700 hover:text-green-600 hover:border-green-600"
          >
            <Filter className="w-5 h-5" />
            <span>Filter</span>
            <ChevronDown className="w-4 h-4" />
          </button>

          {/* Filter Dropdown */}
          {filterOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg z-50">
              <ul className="py-2">
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    onFilterChange("distance");
                    setFilterOpen(false);
                  }}
                >
                  📍 Sort by Distance
                </li>
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    onFilterChange("rating");
                    setFilterOpen(false);
                  }}
                >
                  ⭐ Sort by Rating
                </li>
                <li
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => {
                    onFilterChange("rating");
                    setFilterOpen(false);
                  }}
                >
                  Show all
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Home */}
        <div className="flex items-center gap-2 text-gray-700 hover:text-green-600 cursor-pointer">
          <Home className="w-5 h-5" />
          <span>Home</span>
        </div>

        {/* Profile */}
        <div className="flex items-center gap-2 text-gray-700 hover:text-green-600 cursor-pointer">
          <User className="w-5 h-5" />
          <span>Profile</span>
        </div>
  
   {/* Location */}
        <div
          className="flex flex-col items-center gap-1 text-gray-700 hover:text-green-600 cursor-pointer"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <span>Bhopal, India</span>
          <span>piplani,120</span>
        </div>


      </div>
    </nav>
  );
};

export default Navbar;
