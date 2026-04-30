import {ArrowRight}from 'lucide-react'
const Women = () => {
 return (
     <div className="bg-white">
       <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
         <div className="absolute inset-0">
           <img
             src="https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=1920&q=80"
             alt="Women's Collection"
             className="w-full h-full object-cover object-center"
           />
           <div className="absolute inset-0 bg-black/30"></div>
         </div>
         <div className="relative z-10 h-full flex items-center justify-center px-4">
           <div className="text-center max-w-4xl">
             <p className="text-white text-sm md:text-base font-medium tracking-widest uppercase mb-4 animate-fade-in">
               Spring Collection 2026
             </p>
 
             <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-none mb-6 animate-slide-up">
               WOMEN'S
               <br />
               <span className="text-orange-500">COLLECTION</span>
             </h1>
 
             <p className="text-white text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-8 font-light leading-relaxed animate-fade-in-delay">
               Unleash your power. Designed for the modern athlete who refuses to compromise on style or performance.
             </p>
 
             <button className="group bg-white text-black font-bold text-sm md:text-base px-8 md:px-12 py-4 md:py-5 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center gap-3 animate-fade-in-delay-2">
               SHOP NOW
               <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
             </button>
           </div>
         </div>
 
         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
           <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
             <div className="w-1 h-3 bg-white rounded-full mt-2 animate-scroll"></div>
           </div>
         </div>
       </section>
 
       <section className="py-16 md:py-24 px-4 md:px-8 bg-gray-50">
         <div className="max-w-7xl mx-auto">
           <div className="text-center mb-12 md:mb-16">
             <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black mb-4 tracking-tight">
               Shop by Category
             </h2>
             <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
               Discover the perfect gear for every workout and lifestyle
             </p>
           </div>
 
           {/* 3 Column Grid */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
             
             {/* Category 1: Shoes */}
             <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white">
               <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                 <img
                   src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80"
                   alt="Women's Shoes"
                   className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
               </div>
 
               <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                 <h3 className="text-white text-3xl md:text-4xl font-black mb-2 tracking-tight">
                   SHOES
                 </h3>
                 <p className="text-white/90 text-sm md:text-base mb-4 font-light">
                   Step into performance and style
                 </p>
                 <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                   Shop Shoes
                   <ArrowRight size={16} />
                 </button>
               </div>
 
               {/* Corner Badge */}
               <div className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                 NEW
               </div>
             </div>
 
             <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white">
               <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                 <img
                   src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80"
                   alt="Women's Clothing"
                   className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
               </div>
 
               <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                 <h3 className="text-white text-3xl md:text-4xl font-black mb-2 tracking-tight">
                   CLOTHING
                 </h3>
                 <p className="text-white/90 text-sm md:text-base mb-4 font-light">
                   Move with confidence and comfort
                 </p>
                 <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                   Shop Clothing
                   <ArrowRight size={16} />
                 </button>
               </div>
 
               <div className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                 SALE
               </div>
             </div>
 
             <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer bg-white">
               <div className="relative h-[400px] md:h-[500px] overflow-hidden">
                 <img
                   src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80"
                   alt="Women's Accessories"
                   className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
               </div>
 
               <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                 <h3 className="text-white text-3xl md:text-4xl font-black mb-2 tracking-tight">
                   ACCESSORIES
                 </h3>
                 <p className="text-white/90 text-sm md:text-base mb-4 font-light">
                   Complete your athletic look
                 </p>
                 <button className="bg-white text-black font-bold text-sm px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                   Shop Accessories
                   <ArrowRight size={16} />
                 </button>
               </div>
 
               <div className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                 HOT
               </div>
             </div>
 
           </div>
         </div>
       </section>
 
       {/* Custom Animations */}
       <style >{`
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

export default Women;
