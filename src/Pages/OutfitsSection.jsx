import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const OutfitsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(4);

  const outfits = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      title: "Summer Collection",
      description: "Lightweight & Breathable",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
      title: "Athletic Wear",
      description: "Performance Ready",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&q=80",
      title: "Street Style",
      description: "Urban Fashion",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=800&q=80",
      title: "Running Gear",
      description: "Speed & Comfort",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1622445275576-721325763afe?w=800&q=80",
      title: "Training Essentials",
      description: "Power Through",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800&q=80",
      title: "Casual Comfort",
      description: "Everyday Style",
    },
    {
      id: 7,
      image: "https://pk.image1993.com/cdn/shop/files/Wintarkari_25_20433a84-73c8-4345-9f5d-7bdde2a03c37.jpg?v=1769698547&width=1920",
      title: "Winter Collection",
      description: "Warm & Stylish",
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
      title: "Pro Athletes",
      description: "Championship Level",
    },
  ];

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(4); 1
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);
  const handleNext = () => {
    if (currentIndex + itemsPerView < outfits.length) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const canGoNext = currentIndex + itemsPerView < outfits.length;
  const canGoPrev = currentIndex > 0;

  const totalPages = Math.ceil(outfits.length / itemsPerView);
  const currentPage = Math.floor(currentIndex / itemsPerView);

  return (
    <section className="w-full bg-gray-50 py-12 md:py-16 lg:py-10 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8 md:mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-black mb-2">
              Trending Outfits
            </h2>
            <p className="text-gray-600 text-sm md:text-base">
              Explore the latest styles
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handlePrev}
              disabled={!canGoPrev}
              className={`p-3 rounded-full transition-all duration-300 ${
                !canGoPrev
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
              aria-label="Previous"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              disabled={!canGoNext}
              className={`p-3 rounded-full transition-all duration-300 ${
                !canGoNext
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
              aria-label="Next"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out gap-4 md:gap-6"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {outfits.map((outfit) => (
              <div
                key={outfit.id}
                className="flex-shrink-0 group cursor-pointer"
                style={{
                  width: `calc(${100 / itemsPerView}% - ${
                    itemsPerView === 1 ? 0 : itemsPerView === 2 ? 12 : 18
                  }px)`,
                }}
              >
                <div className="relative w-full h-72 md:h-80 lg:h-96 rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                  <img
                    src={outfit.image}
                    alt={outfit.title}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300"></div>

                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl md:text-2xl font-bold mb-1">
                      {outfit.title}
                    </h3>
                    <p className="text-sm md:text-base opacity-90">
                      {outfit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Navigation Buttons */}
          <div className="flex md:hidden items-center justify-center gap-4 mt-6">
            <button
              onClick={handlePrev}
              disabled={!canGoPrev}
              className={`p-3 rounded-full transition-all duration-300 ${
                !canGoPrev
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              disabled={!canGoNext}
              className={`p-3 rounded-full transition-all duration-300 ${
                !canGoNext
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-black text-white hover:bg-gray-800"
              }`}
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index * itemsPerView)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                currentPage === index
                  ? "bg-black w-8"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OutfitsSection;
