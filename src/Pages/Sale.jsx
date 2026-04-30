import React, { useState, useEffect } from 'react';
import { ArrowRight, Percent, Tag, Zap, Clock } from 'lucide-react';

const Sale = () => {
  // Countdown Timer State
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 15,
    minutes: 42,
    seconds: 30
  });

  // Countdown Effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-black">
      {/* SECTION 1: Hero Banner with Countdown */}
      <section className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-red-600 via-orange-600 to-yellow-500">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)`
          }}></div>
        </div>

        {/* Background Image */}
        <div className="absolute inset-0 mix-blend-overlay opacity-40">
          <img
            src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1920&q=80"
            alt="Sale"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Floating Sale Icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Percent className="absolute top-20 left-10 text-white/20 animate-float" size={80} />
          <Tag className="absolute top-40 right-20 text-white/20 animate-float-delay" size={60} />
          <Zap className="absolute bottom-32 left-1/4 text-yellow-300/30 animate-float-delay-2" size={90} />
          <Percent className="absolute bottom-20 right-1/3 text-white/20 animate-float" size={70} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 h-full min-h-screen flex flex-col items-center justify-center px-4 py-16">
          <div className="text-center max-w-5xl">
            {/* Flash Sale Badge */}
            <div className="inline-flex items-center gap-2 bg-white text-red-600 font-black text-sm md:text-base px-6 py-3 rounded-full mb-6 animate-pulse-scale shadow-2xl">
              <Zap className="fill-red-600" size={20} />
              FLASH SALE - LIMITED TIME!
              <Zap className="fill-red-600" size={20} />
            </div>

            {/* Main Heading */}
            <h1 className="text-white text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-none mb-4 animate-slide-up drop-shadow-2xl">
              UP TO
            </h1>
            <div className="relative inline-block mb-8">
              <h2 className="text-yellow-300 text-8xl md:text-9xl lg:text-[12rem] font-black tracking-tighter leading-none animate-slide-up drop-shadow-2xl">
                70% OFF
              </h2>
              {/* Strikethrough Effect */}
              <div className="absolute top-1/2 left-0 right-0 h-3 md:h-4 bg-red-600 transform -rotate-6"></div>
            </div>

            {/* Description */}
            <p className="text-white text-xl md:text-2xl lg:text-3xl max-w-3xl mx-auto mb-10 font-bold leading-relaxed animate-fade-in-delay drop-shadow-lg">
              Biggest sale of the season! Don't miss out on incredible deals across all categories! 🔥
            </p>

            {/* Countdown Timer */}
            <div className="mb-10 animate-fade-in-delay-2">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Clock className="text-yellow-300" size={24} />
                <p className="text-white text-lg md:text-xl font-bold">SALE ENDS IN:</p>
              </div>
              <div className="flex gap-3 md:gap-6 justify-center">
                {/* Days */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 min-w-[80px] md:min-w-[100px] border-2 border-white/20">
                  <div className="text-yellow-300 text-4xl md:text-5xl font-black mb-1">
                    {String(timeLeft.days).padStart(2, '0')}
                  </div>
                  <div className="text-white text-xs md:text-sm font-bold uppercase">Days</div>
                </div>
                {/* Hours */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 min-w-[80px] md:min-w-[100px] border-2 border-white/20">
                  <div className="text-yellow-300 text-4xl md:text-5xl font-black mb-1">
                    {String(timeLeft.hours).padStart(2, '0')}
                  </div>
                  <div className="text-white text-xs md:text-sm font-bold uppercase">Hours</div>
                </div>
                {/* Minutes */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 min-w-[80px] md:min-w-[100px] border-2 border-white/20">
                  <div className="text-yellow-300 text-4xl md:text-5xl font-black mb-1">
                    {String(timeLeft.minutes).padStart(2, '0')}
                  </div>
                  <div className="text-white text-xs md:text-sm font-bold uppercase">Minutes</div>
                </div>
                {/* Seconds */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-6 min-w-[80px] md:min-w-[100px] border-2 border-white/20">
                  <div className="text-yellow-300 text-4xl md:text-5xl font-black mb-1">
                    {String(timeLeft.seconds).padStart(2, '0')}
                  </div>
                  <div className="text-white text-xs md:text-sm font-bold uppercase">Seconds</div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button className="group bg-white text-red-600 font-black text-lg md:text-xl px-12 md:px-16 py-5 md:py-6 rounded-full hover:bg-yellow-300 hover:text-black hover:scale-110 transition-all duration-300 shadow-2xl inline-flex items-center gap-3 animate-fade-in-delay-2">
              SHOP NOW
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={28} />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 2: Featured Sale Categories */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-4 tracking-tight">
              Shop by <span className="text-red-500">Category</span>
            </h2>
            <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto font-medium">
              Unbeatable prices across all collections! ⚡
            </p>
          </div>

          {/* 3 Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            
            {/* Category 1: Men's Sale */}
            <div className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-red-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2 hover:scale-105">
              <div className="relative h-[450px] md:h-[550px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80"
                  alt="Men's Sale"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                {/* Red Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/90 via-red-600/40 to-transparent"></div>
                
                {/* Diagonal Stripe Pattern */}
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                }}></div>
              </div>

              {/* Discount Badge */}
              <div className="absolute top-6 right-6 bg-yellow-400 text-black font-black text-2xl md:text-3xl px-6 py-3 rounded-full rotate-12 shadow-2xl animate-pulse-scale">
                -60%
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-white text-4xl md:text-5xl font-black mb-2 tracking-tight">
                  MEN'S SALE
                </h3>
                <p className="text-white text-base md:text-lg mb-4 font-bold">
                  Unbeatable deals on men's gear 🔥
                </p>
                <button className="bg-white text-red-600 font-black text-sm px-8 py-4 rounded-full hover:bg-yellow-400 hover:text-black transition-all duration-300 inline-flex items-center gap-2 shadow-xl">
                  Shop Men's
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-red-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2 hover:scale-105">
              <div className="relative h-[450px] md:h-[550px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80"
                  alt="Women's Sale"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/90 via-red-600/40 to-transparent"></div>
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                }}></div>
              </div>

              <div className="absolute top-6 right-6 bg-yellow-400 text-black font-black text-2xl md:text-3xl px-6 py-3 rounded-full rotate-12 shadow-2xl animate-pulse-scale">
                -70%
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-white text-4xl md:text-5xl font-black mb-2 tracking-tight">
                  WOMEN'S SALE
                </h3>
                <p className="text-white text-base md:text-lg mb-4 font-bold">
                  Massive savings on women's styles ⚡
                </p>
                <button className="bg-white text-red-600 font-black text-sm px-8 py-4 rounded-full hover:bg-yellow-400 hover:text-black transition-all duration-300 inline-flex items-center gap-2 shadow-xl">
                  Shop Women's
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            {/* Category 3: Kids' Sale */}
            <div className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-red-500/50 transition-all duration-500 cursor-pointer bg-gray-900 transform hover:-translate-y-2 hover:scale-105">
              <div className="relative h-[450px] md:h-[550px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1514090458221-65bb69cf63e4?w=800&q=80"
                  alt="Kids Sale"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/90 via-red-600/40 to-transparent"></div>
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`
                }}></div>
              </div>

              <div className="absolute top-6 right-6 bg-yellow-400 text-black font-black text-2xl md:text-3xl px-6 py-3 rounded-full rotate-12 shadow-2xl animate-pulse-scale">
                -50%
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-white text-4xl md:text-5xl font-black mb-2 tracking-tight">
                  KIDS' SALE
                </h3>
                <p className="text-white text-base md:text-lg mb-4 font-bold">
                  Amazing prices on kids' favorites 🎉
                </p>
                <button className="bg-white text-red-600 font-black text-sm px-8 py-4 rounded-full hover:bg-yellow-400 hover:text-black transition-all duration-300 inline-flex items-center gap-2 shadow-xl">
                  Shop Kids'
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

          </div>
          <div className="text-center mt-16">
            <button className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-black text-base md:text-lg px-12 py-5 rounded-full hover:scale-110 transition-all duration-300 shadow-2xl inline-flex items-center gap-3">
              VIEW ALL SALE ITEMS
              <ArrowRight size={24} />
            </button>
          </div>
        </div>
      </section>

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

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(10deg);
          }
        }

        @keyframes pulse-scale {
          0%, 100% {
            transform: scale(1) rotate(12deg);
          }
          50% {
            transform: scale(1.1) rotate(12deg);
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
          animation: float 5s ease-in-out infinite;
        }

        .animate-float-delay {
          animation: float 5s ease-in-out 1.5s infinite;
        }

        .animate-float-delay-2 {
          animation: float 5s ease-in-out 3s infinite;
        }

        .animate-pulse-scale {
          animation: pulse-scale 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Sale;
