import { Link } from "react-router-dom";

const TopBar = () => {
  return (
    <div className="flex justify-between items-center align-middle px-4 md:px-6 h-9 md:h-12 bg-gray-100 text-xs md:text-sm text-gray-800 shadow-md">
      
      <div className="flex items-center gap-2 font-semibold">
        <span className="text-lg md:text-2xl font-extrabold text-black">SHOPPING</span>
      </div>

      <div className="hidden md:flex items-center gap-3 lg:gap-4">
        <Link to="/store" className="hover:text-black whitespace-nowrap">
          Find a Store
        </Link>
        <span className="text-gray-400">|</span>

        <Link to="/help" className="hover:text-black">
          Help
        </Link>
        <span className="text-gray-400">|</span>

        <Link to="/join" className="hover:text-black whitespace-nowrap">
          Join Us
        </Link>
        <span className="text-gray-400">|</span>

        <Link to="/login" className="hover:text-black font-medium whitespace-nowrap">
          Sign In
        </Link>
      </div>
    </div>
  );
};

export default TopBar;
