import { Link } from "react-router-dom";
import { Search, ShoppingBag, Heart, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-white border-b border-gray-100">
      <div className="max-w-8xl mx-auto px-5 md:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 hover:bg-gray-100 rounded-md"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link
          to="/"
          className="text-xl md:text-2xl font-extrabold tracking-tight "
        >
          NIKE
        </Link>

        {/* Center - Desktop Links */}
        <ul className="hidden md:flex items-center gap-4 lg:gap-8 text-sm font-medium">
          <li>
            <Link to="/men" className="hover:border-b-2 border-black pb-1">
              Men
            </Link>
          </li>
          <li>
            <Link to="/women" className="hover:border-b-2 border-black pb-1">
              Women
            </Link>
          </li>
          <li>
            <Link to="/kids" className="hover:border-b-2 border-black pb-1">
              Kids
            </Link>
          </li>
          <li>
            <Link to="/sale" className="hover:border-b-2 border-black pb-1">
              Sale
            </Link>
          </li>
          <li>
            <Link to="/sports" className="hover:border-b-2 border-black pb-1">
              Sports
            </Link>
          </li>
          
        </ul>

        {/* Right - Icons */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Search - Desktop */}
          <div className="hidden lg:flex border-2 w-44 xl:w-52 h-10 border-gray-200 bg-gray-100 rounded-full px-3 items-center">
            <Search size={20} className="text-gray-600" />
            <input
              className="outline-none bg-transparent pl-2 w-full text-sm"
              type="text"
              placeholder="Search"
            />
          </div>

          {/* Search Icon - Mobile/Tablet */}
          <button className="lg:hidden p-2 hover:bg-gray-100 rounded-full">
            <Search size={20} />
          </button>

          {/* Heart & Bag Icons */}
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Heart size={20} className="md:w-6 md:h-6" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <ShoppingBag size={20} className="md:w-6 md:h-6" />
          </button>
        </div>
      </div>
      <div
        className={`md:hidden fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={`fixed left-0 top-0 h-full w-72 bg-white shadow-xl transform transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-4 border-b">
            <span className="text-xl font-extrabold">NIKE</span>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-md"
            >
              <X size={24} />
            </button>
          </div>

          <ul className="flex flex-col p-4 space-y-1">
            <li>
              <Link
                to="/men"
                className="block py-3 px-4 hover:bg-gray-100 rounded-md font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Men
              </Link>
            </li>
            <li>
              <Link
                to="/women"
                className="block py-3 px-4 hover:bg-gray-100 rounded-md font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Women
              </Link>
            </li>
            <li>
              <Link
                to="/kids"
                className="block py-3 px-4 hover:bg-gray-100 rounded-md font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Kids
              </Link>
            </li>
            <li>
              <Link
                to="/sale"
                className="block py-3 px-4 hover:bg-gray-100 rounded-md font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Sale
              </Link>
            </li>
            <li>
              <Link
                to="/sports"
                className="block py-3 px-4 hover:bg-gray-100 rounded-md font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Sports
              </Link>
            </li>
            <li>
              <Link
                to="/sportsware"
                className="block py-3 px-4 hover:bg-gray-100 rounded-md font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Sportsware
              </Link>
            </li>
          </ul>

          <div className="absolute bottom-5 left-0 right-0 p-4 border-t bg-gray-50">
            <div className="space-y-2">
              <Link
                to="/store"
                className="block py-2 text-sm hover:underline"
                onClick={() => setIsMenuOpen(false)}
              >
                Find a Store
              </Link>
              <Link
                to="/help"
                className="block py-2 text-sm hover:underline"
                onClick={() => setIsMenuOpen(false)}
              >
                Help
              </Link>
              <Link
                to="/join"
                className="block py-2 text-sm font-medium hover:underline bg-black text-white text-center rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                Join Us
              </Link>
              <Link
                to="/login"
                className="block py-2 text-sm font-medium hover:underline bg-black text-white text-center rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
