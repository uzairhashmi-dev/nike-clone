import React from 'react';

const ImageTextSection = () => {
  return (
    <section className="relative w-full min-h-screen bg-gray-200 overflow-hidden py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          
          <div className="relative group order-2 lg:order-1">
            <div className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80"
                alt="Nike Sneakers"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white text-2xl md:text-3xl font-black tracking-tight mb-2">
                  AIR MAX
                </h3>
                <p className="text-white/80 text-sm md:text-base font-medium">
                  Legendary Comfort
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 order-1 lg:order-2 text-center px-4 md:px-8">
            <div className="space-y-6 md:space-y-8">
              <div className="inline-block">
                <span className="text-orange-500 text-xs md:text-sm font-bold uppercase tracking-widest border-2 border-orange-500 px-4 py-2 rounded-full">
                  New Release
                </span>
              </div>

              <h1 className="text-black text-5xl md:text-6xl lg:text-7xl font-black leading-none tracking-tighter">
                JUST
                <br />
                <span className="text-orange-500">DO IT</span>
              </h1>

              <p className="text-gray-700 text-base md:text-lg lg:text-xl max-w-md mx-auto leading-relaxed font-light">
                Experience the perfect blend of style and performance. 
                Engineered for athletes, designed for champions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <button className="w-full sm:w-auto bg-white text-black font-bold text-sm md:text-base px-8 py-4 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg">
                  SHOP NOW
                </button>
                <button className="w-full sm:w-auto bg-transparent text-black  border-2 border-black font-bold text-sm md:text-base px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105">
                  LEARN MORE
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8 max-w-lg mx-auto">
                <div className="text-center">
                  <div className="text-orange-500 text-2xl md:text-3xl font-black mb-1">24/7</div>
                  <div className="text-gray-400 text-xs md:text-sm font-medium">Support</div>
                </div>
                <div className="text-center border-x border-gray-700">
                  <div className="text-orange-500 text-2xl md:text-3xl font-black mb-1">100%</div>
                  <div className="text-gray-400 text-xs md:text-sm font-medium">Quality</div>
                </div>
                <div className="text-center">
                  <div className="text-orange-500 text-2xl md:text-3xl font-black mb-1">FREE</div>
                  <div className="text-gray-400 text-xs md:text-sm font-medium">Shipping</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group order-3">
            <div className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80"
                alt="Nike Sports"
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white text-2xl md:text-3xl font-black tracking-tight mb-2">
                  REACT
                </h3>
                <p className="text-white/80 text-sm md:text-base font-medium">
                  Ultimate Cushioning
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute top-20 right-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
    </section>
  );
};

export default ImageTextSection;
