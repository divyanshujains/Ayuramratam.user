import React, { useState } from "react";
import { MapPin, Home, User, Leaf, Search, ChevronDown, Filter } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = ({ onFilterChange }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <nav className=" bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <Leaf className="w-8 h-8 text-green-600" />
        <span className="font-bold text-xl text-gray-800">Ayuramritam</span>
      </div>

      {/* Search Bar */}
      <div className="flex-1 px-6">
        <div className="relative max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search Panchakarma centers..."
            className="w-full pl-10 pr-4 py-2 border-1 border-green-400  rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-6 relative">
       

        
    

        {/* Home */}
        <Link to={'/home'} className="flex items-center gap-2 text-gray-700 hover:text-green-600 cursor-pointer">
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>
          <Link to={'/usertherapies'} className="flex items-center gap-2 text-gray-700 hover:text-green-600 cursor-pointer">
          
          <span>Your therapies</span>
        </Link>

        {/* Profile */}
        <div className="flex items-center gap-2 text-gray-700 hover:text-green-600 cursor-pointer">
          <User className="w-5 h-5" />
          <span>Profile</span>
        </div>
        

         <div
          className="flex flex-col items-center  text-gray-700 font-semibold  text-sm hover:text-green-600 cursor-pointer"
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
