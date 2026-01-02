import React from 'react';

const Recmd = () => {
  return (
    <div className="min-h-screen bg-white">

      {/* Title */}
      <h2 className="text-4xl sm:text-5xl font-extrabold text-[#a87625] text-center px-4">
        Global Dish Spotlight
      </h2>

    
      <div className="h-16 sm:h-20 lg:h-20" />

      <div className="relative flex flex-col lg:flex-row items-center justify-center gap-20 lg:gap-28 max-w-6xl mx-auto px-6 py-12">

        {/* ================= LEFT IMAGE ================= */}
        <div className="relative lg:ml-25 w-[85%] sm:w-[65%] lg:w-[25%] mt-10 rounded-tl-4xl rounded-br-4xl overflow-visible">
          <img
            src="https://i.pinimg.com/1200x/83/3a/06/833a06e870839cb5322e705465e7600e.jpg"
            alt="Vietnamese Dish"
            className="w-full h-auto object-cover"
          />

          {/* Price Badge — half outside top & left */}
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-[#4a3728] flex flex-col items-center justify-start shadow-2xl border border-white">
              <p className="text-white pt-4 text-sm md:text-base line-through">
                ₹497
              </p>
              <p className="text-white text-2xl md:text-3xl font-bold">
                ₹149
              </p>
              <p className="text-white text-xs md:text-sm font-medium">
                70% OFF
              </p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="flex flex-col gap-6 w-full lg:w-[60%] text-center lg:text-left px-2 sm:px-6">

          <h3 className="font-bold text-xl text-[#7d8d2a]">
            Today’s Vietnamese Special – 70% OFF!
          </h3>

          <h4
            className="font-serif italic text-3xl sm:text-4xl font-bold
            bg-gradient-to-r from-[#8b7355] to-[#4a3728]
            bg-clip-text text-transparent"
          >
            Authentic Beef Pho
          </h4>

          <p className="text-lg text-gray-500 max-w-xl mx-auto lg:mx-0">
            Fragrant rice noodle soup in a rich, aromatic beef broth simmered
            for hours, topped with tender sliced beef, fresh herbs, bean
            sprouts, lime, and chili. A comforting Vietnamese classic that's
            light, flavorful, and utterly satisfying!
          </p>

          <p className="text-lg text-gray-500 max-w-xl mx-auto lg:mx-0">
            Served with sides like stir-fried morning glory with beef, grilled
            pork bun cha, and turmeric fried rice – just like in the photo!
          </p>

          <p className="text-lg text-gray-600 font-semibold max-w-xl mx-auto lg:mx-0">
            Don't miss this limited-time Vietnamese feast! Order now and taste
            the streets of Hanoi at home.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Recmd;
