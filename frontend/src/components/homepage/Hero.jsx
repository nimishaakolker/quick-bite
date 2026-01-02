// src/components/Hero.tsx
import React from "react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-[#fefefe] text-center overflow-hidden px-4 sm:px-6 md:px-8 pt-16 md:pt-24 lg:pt-32">

      {/* Hero Content */}
      <div className="hero-content max-w-3xl z-10 flex flex-col items-center space-y-8 md:space-y-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#8b7355] leading-snug">
          Hungry...?
        </h2>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#44300F] leading-snug">
          Get Your Favorites Delivered Fast!
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-[#798051] opacity-95 leading-relaxed max-w-xl">
          Order from top restaurants • Fresh food in minutes &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        </p>

        {/* Button wrapped in div to allow independent spacing */}
        <div className="mt-12 sm:mt-16 md:mt-20">
          <a
            href="#restaurants"
            className="w-full sm:w-96 md:w-[150px] lg:w-[260px] lg:min-h-[30px]
                       bg-gradient-to-r from-[#8b7355] to-[#4a3728] 
                       hover:from-[#6b4e3d] hover:to-[#4a3728] 
                       text-[#f6ede8] font-semibold shadow-lg 
                       hover:shadow-xl transition-all duration-300 ease-in-out 
                       px-10 py-5 text-xl text-center block"
          >
            Order Now
          </a>
        </div>
      </div>

      {/* Floating Icons */}
      <div className="floating-icons absolute inset-0 pointer-events-none">
        <img
          src="https://cdnl.iconscout.com/lottie/premium/thumb/burger-animation-gif-download-4091576.gif"
          alt="Floating Burger"
          className="absolute w-20 sm:w-28 md:w-32 opacity-70 animate-float top-[15%] left-[5%]"
        />
        <img
          src="https://cdnl.iconscout.com/lottie/premium/thumb/fast-food-delivery-animation-gif-download-9553461.gif"
          alt="Floating Delivery"
          className="absolute w-20 sm:w-28 md:w-32 opacity-70 animate-float-slow bottom-[65%] right-[5%]"
        />
        <img
          src="https://cdnl.iconscout.com/lottie/premium/thumb/food-delivery-animation-gif-download-8102944.gif"
          alt="Delivery Scooter"
          className="absolute w-28 sm:w-36 md:w-40 opacity-75 animate-float-right bottom-[10%] right-[5%]"
        />
      </div>

      {/* Floating Animations */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0) translateX(0) rotate(0deg); }
          25% { transform: translateY(-40px) translateX(20px) rotate(10deg); }
          50% { transform: translateY(-20px) translateX(-20px) rotate(-10deg); }
          75% { transform: translateY(30px) translateX(25px) rotate(15deg); }
          100% { transform: translateY(0) translateX(0) rotate(0deg); }
        }
        .animate-float { animation: float 20s infinite linear; }
        .animate-float-slow { animation: float 25s infinite linear 10s; }
        .animate-float-right { animation: float 22s infinite ease-in-out 8s; }
      `}</style>
    </section>
  );
};

export default Hero;