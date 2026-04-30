import React from 'react';
import { ArrowRight, Star } from 'lucide-react';

const Kids = () => {
  return (
    <div className="bg-white">
      <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/30 via-purple-500/20 to-blue-500/30"></div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-16 h-16 bg-yellow-400 rounded-full opacity-60 animate-float"></div>
          <div className="absolute top-40 right-20 w-12 h-12 bg-pink-400 rounded-full opacity-60 animate-float-delay"></div>
          <div className="absolute bottom-32 left-1/4 w-20 h-20 bg-blue-400 rounded-full opacity-60 animate-float-delay-2"></div>
          <div className="absolute bottom-20 right-1/3 w-14 h-14 bg-green-400 rounded-full opacity-60 animate-float"></div>
        </div>

        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="text-center max-w-4xl">
            <div className="flex items-center justify-center gap-2 mb-4 animate-fade-in">
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <p className="text-white text-sm md:text-base font-bold tracking-widest uppercase">
                New Arrivals 2026
              </p>
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
            </div>

            <h1 className="text-white text-6xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-none mb-6 animate-slide-up drop-shadow-2xl">
              KIDS
              <br />
              <span className="text-yellow-400">PLAYGROUND</span>
            </h1>

            <p className="text-white text-lg md:text-xl lg:text-2xl max-w-2xl mx-auto mb-8 font-bold leading-relaxed animate-fade-in-delay drop-shadow-lg">
              Play hard, dream big! Gear up for endless adventures with the coolest styles! 🚀
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay-2">
              <button className="group bg-yellow-400 text-black font-black text-base md:text-lg px-10 md:px-14 py-5 md:py-6 rounded-full hover:bg-white hover:scale-110 transition-all duration-300 shadow-2xl inline-flex items-center gap-3">
                SHOP BOYS
                <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={24} />
              </button>
              <button className="group bg-pink-500 text-white font-black text-base md:text-lg px-10 md:px-14 py-5 md:py-6 rounded-full hover:bg-white hover:text-pink-500 hover:scale-110 transition-all duration-300 shadow-2xl inline-flex items-center gap-3">
                SHOP GIRLS
                <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={24} />
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-orange-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-4 tracking-tight">
              Shop by <span className="text-orange-500">Category</span>
            </h2>
            <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto font-medium">
              Everything your little champion needs! ⚡
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            
            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white transform hover:-translate-y-2">
              <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80"
                  alt="Kids Shoes"
                  className="w-full h-full object-cover transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/80 via-blue-400/30 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  <h3 className="text-white text-4xl md:text-5xl font-black tracking-tight">
                    SHOES
                  </h3>
                </div>
                <p className="text-white text-base md:text-lg mb-4 font-bold">
                  Run, jump, play all day! 👟
                </p>
                <button className="bg-yellow-400 text-black font-black text-sm px-6 py-3 rounded-full hover:bg-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 shadow-lg">
                  Shop Now
                  <ArrowRight size={16} />
                </button>
              </div>

              {/* Corner Badge */}
              <div className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-black px-4 py-2 rounded-full rotate-12 shadow-lg">
                NEW!
              </div>
            </div>

            {/* Category 2: Clothing */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white transform hover:-translate-y-2">
              <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80"
                  alt="Kids Clothing"
                  className="w-full h-full object-cover transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-600/80 via-pink-400/30 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  <h3 className="text-white text-4xl md:text-5xl font-black tracking-tight">
                    CLOTHING
                  </h3>
                </div>
                <p className="text-white text-base md:text-lg mb-4 font-bold">
                  Cool styles for cool kids! 👕
                </p>
                <button className="bg-yellow-400 text-black font-black text-sm px-6 py-3 rounded-full hover:bg-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 shadow-lg">
                  Shop Now
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="absolute top-4 right-4 bg-pink-500 text-white text-xs font-black px-4 py-2 rounded-full rotate-12 shadow-lg">
                HOT!
              </div>
            </div>

            {/* Category 3: Accessories */}
            <div className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white transform hover:-translate-y-2">
              <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80"
                  alt="Kids Accessories"
                  className="w-full h-full object-cover transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-600/80 via-green-400/30 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  <h3 className="text-white text-4xl md:text-5xl font-black tracking-tight">
                    GEAR
                  </h3>
                </div>
                <p className="text-white text-base md:text-lg mb-4 font-bold">
                  Bags, balls & more fun! 🎒
                </p>
                <button className="bg-yellow-400 text-black font-black text-sm px-6 py-3 rounded-full hover:bg-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 shadow-lg">
                  Shop Now
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-black px-4 py-2 rounded-full rotate-12 shadow-lg">
                FUN!
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes scroll {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(10px);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.3s both;
        }

        .animate-fade-in-delay-2 {
          animation: fade-in 1s ease-out 0.6s both;
        }

        .animate-slide-up {
          animation: slide-up 1s ease-out 0.15s both;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: float 4s ease-in-out 1s infinite;
        }

        .animate-float-delay-2 {
          animation: float 4s ease-in-out 2s infinite;
        }

        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Kids;
