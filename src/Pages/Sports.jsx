import React from 'react';
import { ArrowRight, Trophy } from 'lucide-react';

const Sports = () => {
  return (
    <div className="bg-black">
      <section className="relative w-full h-screen h-42rem">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1920&q=80"
            alt="Sports"
            className="w-full h-full object-cover object-center"
          />
          {/* Dark Overlay with Gradient */}
          <div className="absolute inset-0  from-black via-black/70 to-transparent"></div>
        </div>

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex items-center px-4 md:px-8 lg:px-16">
          <div className="max-w-4xl">
            {/* Trophy Icon with Animation */}
            <div className="flex items-center gap-3 mb-6 animate-fade-in">
              <Trophy className="text-orange-500" size={40} />
              <span className="text-orange-500 text-sm md:text-base font-bold uppercase tracking-widest border-2 border-orange-500 px-4 py-2 rounded-full">
                Performance Gear
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-white text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-none mb-6 animate-slide-up">
              BUILT FOR
              <br />
              <span className="text-orange-500">CHAMPIONS</span>
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-lg md:text-xl lg:text-2xl max-w-2xl mb-10 font-light leading-relaxed animate-fade-in-delay">
              Elite performance starts here. Discover sport-specific gear engineered for athletes who demand excellence.
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6 max-w-2xl mb-10 animate-fade-in-delay-2">
              <div className="border-l-4 border-orange-500 pl-4">
                <div className="text-orange-500 text-3xl md:text-4xl font-black mb-1">15+</div>
                <div className="text-gray-400 text-xs md:text-sm font-medium uppercase">Sports</div>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <div className="text-orange-500 text-3xl md:text-4xl font-black mb-1">1000+</div>
                <div className="text-gray-400 text-xs md:text-sm font-medium uppercase">Products</div>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <div className="text-orange-500 text-3xl md:text-4xl font-black mb-1">#1</div>
                <div className="text-gray-400 text-xs md:text-sm font-medium uppercase">Choice</div>
              </div>
            </div>

            {/* CTA Button */}
            <button className="group bg-orange-500 text-white font-bold text-base md:text-lg px-10 md:px-14 py-5 md:py-6 rounded-full hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center gap-3 animate-fade-in-delay-2">
              EXPLORE ALL SPORTS
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={24} />
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Shop by Sport - Grid Layout */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-gray-200">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-4 tracking-tight">
              Shop by <span className="text-orange-500">Sport</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
              Find the perfect gear for your game
            </p>
          </div>

          {/* Sports Grid - 3 columns on desktop, 2 on tablet, 1 on mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            
            {/* Sport 1: Running */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-orange-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2">
              <div className="relative h-96 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&q=80"
                  alt="Running"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0  from-black via-black/50 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="text-orange-500 text-sm font-bold uppercase tracking-wider mb-2">
                  Go The Distance
                </div>
                <h3 className="text-white text-3xl md:text-4xl font-black mb-3 tracking-tight">
                  RUNNING
                </h3>
                <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                  Shop Running
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Sport 2: Basketball */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-orange-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2">
              <div className="relative h-96 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80"
                  alt="Basketball"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient from-black via-black/50 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="text-orange-500 text-sm font-bold uppercase tracking-wider mb-2">
                  Dominate The Court
                </div>
                <h3 className="text-white text-3xl md:text-4xl font-black mb-3 tracking-tight">
                  BASKETBALL
                </h3>
                <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                  Shop Basketball
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Sport 3: Football */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-orange-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2">
              <div className="relative h-96 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80"
                  alt="Football"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient from-black via-black/50 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="text-orange-500 text-sm font-bold uppercase tracking-wider mb-2">
                  Own The Pitch
                </div>
                <h3 className="text-white text-3xl md:text-4xl font-black mb-3 tracking-tight">
                  FOOTBALL
                </h3>
                <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                  Shop Football
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Sport 4: Training */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-orange-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2">
              <div className="relative h-96 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80"
                  alt="Training"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient from-black via-black/50 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="text-orange-500 text-sm font-bold uppercase tracking-wider mb-2">
                  Push Your Limits
                </div>
                <h3 className="text-white text-3xl md:text-4xl font-black mb-3 tracking-tight">
                  TRAINING
                </h3>
                <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                  Shop Training
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Sport 5: Yoga */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-orange-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2">
              <div className="relative h-96 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80"
                  alt="Yoga"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient from-black via-black/50 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="text-orange-500 text-sm font-bold uppercase tracking-wider mb-2">
                  Find Your Flow
                </div>
                <h3 className="text-white text-3xl md:text-4xl font-black mb-3 tracking-tight">
                  YOGA
                </h3>
                <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                  Shop Yoga
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Sport 6: Golf */}
            <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-orange-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2">
              <div className="relative h-96 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80"
                  alt="Golf"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient from-black via-black/50 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="text-orange-500 text-sm font-bold uppercase tracking-wider mb-2">
                  Master The Course
                </div>
                <h3 className="text-white text-3xl md:text-4xl font-black mb-3 tracking-tight">
                  GOLF
                </h3>
                <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                  Shop Golf
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

          </div>

          {/* View All CTA */}
          <div className="text-center mt-16">
            <button className="bg-transparent border-2 border-orange-500 text-orange-500 font-bold text-base md:text-lg px-12 py-5 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:scale-105 inline-flex items-center gap-3">
              VIEW ALL SPORTS
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* Custom Animations */}
      <style >{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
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

        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Sports;
