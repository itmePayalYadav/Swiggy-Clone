"use client";

import { FaLocationDot } from "react-icons/fa6";
import { Search } from "lucide-react";

const SearchBar = () => {
    return (
        <div className="w-3/5 flex gap-4">
        {/* Delivery Location Input */}
        <div className="bg-white relative w-full rounded-xl shadow-md">
            <FaLocationDot className="absolute left-4 top-1/2 -translate-y-1/2 text-accent-foreground w-6 h-6" />
            <input type="text" placeholder="Enter your delivery location" className="w-full pl-12 pr-4 py-4 text-gray-600 text-base font-medium placeholder:text-gray-600 rounded-xl focus:ring-2 focus:ring-accent-foreground focus:outline-none"/>
        </div>

        {/* Restaurant / Food Search Input */}
        <div className="bg-white relative w-full rounded-xl py-4 px-4 shadow-md flex items-center cursor-pointer">
            <span className="text-gray-600 text-base font-medium">
                Search for restaurants, dishes and more
            </span>
            <Search className="absolute right-4 text-accent-foreground w-6 h-6" />
        </div>
        </div>
    );
};

export default SearchBar;
