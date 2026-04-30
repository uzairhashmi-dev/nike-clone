import { ArrowRight } from "lucide-react";
export default function MenHeroSection() {
  return (
    <section className="w-full h-screen bg-[url('https://images.unsplash.com/photo-1562424995-2efe650421dd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHNuZWFrZXJ8ZW58MHx8MHx8fDA%3D')] bg-cover bg-center relative text-white">
      <div className="absolute inset-0 bg-black opacity-40"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-10">
        <h1 className="text-6xl text-orange-500 font-bold mb-4">
          Men Collection
        </h1>
        <p className="text-xl mb-6">Explore Men’s New Arrivals & Bestsellers</p>
        <button className="group bg-white text-black font-bold text-sm md:text-base px-8 md:px-12 py-4 md:py-5 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center gap-3 animate-fade-in-delay-2">
          SHOP NOW
          <ArrowRight
            className="group-hover:translate-x-1 transition-transform duration-300"
            size={20}
          />
        </button>
      </div>
    </section>
  );
}
