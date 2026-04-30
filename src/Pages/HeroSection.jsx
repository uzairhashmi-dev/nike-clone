import { Link } from "react-router-dom";
import SOCCER from "../images/view-soccer-shoes.jpg";
const HeroSection = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Hero Background Image */}
      <div className="absolute inset-0">
        <img
          src={SOCCER}
          alt="Nike Shoes"
          className="w-full h-full object-cover "
        />
        {/* Dark Overlay for better text visibility */}
        <div className="absolute inset-0 bg-opacity-30"></div>
      </div>

      {/* Hero Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 md:px-6 lg:px-8">
        {/* Heading */}
        <h1 className="text-white text-3xl md:text-5xl lg:text-7xl font-extrabold mb-4 md:mb-6 tracking-tight drop-shadow-2xl">
          JUST DO IT
        </h1>
        
        <p className="text-white text-base md:text-lg lg:text-xl mb-6 md:mb-8 max-w-2xl font-medium drop-shadow-lg">
          Discover the latest collection of performance footwear and athletic gear
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
          <Link
            to="/explore"
            className="px-8 md:px-10 py-3 md:py-4 bg-black text-white font-semibold rounded-full hover:bg-gray-900 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm md:text-base"
          >
            Explore
          </Link>
          
          <Link
            to="/watch"
            className="px-8 md:px-10 py-3 md:py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm md:text-base"
          >
            Watch
          </Link>
        </div>
      </div>

      {/* Bottom Scroll Indicator (Optional) */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
