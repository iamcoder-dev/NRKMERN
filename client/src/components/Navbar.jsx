
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Search, Home, Plus, Building2 } from "lucide-react";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/properties?location=${search}&price=${price}`);
    setMenuOpen(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-indigo-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row */}
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-2 text-white font-bold text-xl hover:text-blue-100 transition-colors"
          >
            <Building2 size={28} className="text-amber-400" />
            <span className="hidden sm:block">NRK Builder</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              to="/" 
              className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-white hover:bg-blue-600 transition-colors"
            >
              <Home size={18} className="mr-1" />
              Home
            </Link>
            
            <Link 
              to="/add-property" 
              className="flex items-center bg-emerald-500 hover:bg-emerald-600 px-4 py-2 rounded-md text-sm font-medium text-white transition-colors shadow-md"
            >
              <Plus size={18} className="mr-1" />
              Add Property
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-600 focus:outline-none transition-colors"
            aria-expanded="false"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Search Section */}
        <div
          className={`${menuOpen ? "block" : "hidden"} md:block pb-4 md:pb-6 transition-all duration-300`}
        >
          <div className="flex flex-col md:flex-row gap-3 bg-white p-4 rounded-lg shadow-md">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search location..."
                className="pl-10 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full text-gray-700"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyPress={handleKeyPress}
              />
            </div>

            <select
              className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-700 w-full md:w-auto"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            >
              <option value="">All Prices</option>
              <option value="2000000">Up to 20 Lakh</option>
              <option value="5000000">Up to 50 Lakh</option>
              <option value="10000000">Up to 1 Cr</option>
            </select>

            <button
              onClick={handleSearch}
              className="bg-amber-500 hover:bg-amber-600 px-6 py-3 rounded-lg text-white font-medium flex items-center justify-center transition-colors shadow-md"
            >
              <Search size={18} className="mr-2" />
              Search
            </button>
          </div>
          
          {/* Mobile */}
          <div className="mt-4 md:hidden bg-white rounded-lg shadow-md p-3">
            <Link 
              to="/" 
              className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-blue-50 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              <Home size={18} className="mr-2 text-blue-600" />
              Home
            </Link>
            
            <Link 
              to="/add-property" 
              className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-blue-50 transition-colors mt-2"
              onClick={() => setMenuOpen(false)}
            >
              <Plus size={18} className="mr-2 text-emerald-600" />
              Add Property
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
