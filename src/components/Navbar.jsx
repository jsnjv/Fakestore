import React from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiSearch } from "react-icons/fi";

export default function Navbar({ cartCount }) {
  return (
    <div className="w-full bg-[#131921] text-white px-4 py-3 flex items-center shadow-md sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="text-xl font-semibold mr-6">
        FakeStore
      </Link>

      {/* Search */}
      <div className="flex flex-1 max-w-2xl">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full px-3 py-2 text-black rounded-l-md"
        />
        <button className="bg-yellow-400 text-black px-3 rounded-r-md">
          <FiSearch size={20} />
        </button>
      </div>

      {/* Cart */}
      <Link to="/cart" className="ml-6 flex items-center gap-2 relative">
        <FiShoppingCart size={24} />
        <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs px-1 rounded-full">
          {cartCount}
        </span>
      </Link>
    </div>
  );
}
