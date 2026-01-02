// src/components/IndianDelicacies.jsx
import React from 'react';

export default function IndianDelicacies() {
  return (
    <div className="relative bg-[#fefefe] pt-24 pb-32 overflow-visible">

      {/* ================= TITLE ================= */}
      <h2 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#a87625] font-sans text-center mb-32 sm:mb-40 px-4">
        Authentic Indian Delicacies
      </h2>

      {/* 🔒 DESKTOP SPACER (protects space from negative margins) */}
      <div className="hidden lg:block h-20" />

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex flex-col lg:flex-row gap-16 items-start relative z-10">

        {/* ================= LEFT IMAGES — DESKTOP (UNCHANGED) ================= */}
        <div className="hidden lg:block w-full lg:w-[40%] -mt-65 ml-25 relative min-h-[560px]">
          <div className="relative">
            <div className="h-50 absolute left-10 rounded-tr-4xl rounded-bl-4xl overflow-hidden w-45">
              <img
                src="https://i.pinimg.com/1200x/7f/6d/3e/7f6d3ebdca842e61864b698a277c5418.jpg"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="h-40 overflow-hidden rounded-tl-4xl rounded-br-4xl -bottom-52 left-56 z-10 absolute w-40">
              <img
                src="https://i.pinimg.com/736x/b1/3b/7c/b13b7c679f089ec0e996509faf583fa6.jpg"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="relative">
            <div className="h-50 rounded-tr-4xl rounded-bl-4xl overflow-hidden absolute top-53 left-56 w-45">
              <img
                src="https://i.pinimg.com/736x/01/61/50/016150ee8eb9d4e2238a316f5170879e.jpg"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="h-40 absolute top-51 rounded-tl-4xl overflow-hidden rounded-br-4xl left-15 w-40">
              <img
                src="https://i.pinimg.com/1200x/1b/da/ca/1bdaca54b40441bc8a1bccc733e3ca43.jpg"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        {/* ==================================================================== */}

        {/* ================= MOBILE & TABLET IMAGES ================= */}
        <div className="lg:hidden w-full flex justify-center">
          <div className="grid grid-cols-2 gap-6 max-w-md px-4">
            {[
              "7f6d3ebdca842e61864b698a277c5418",
              "b13b7c679f089ec0e996509faf583fa6",
              "016150ee8eb9d4e2238a316f5170879e",
              "1bdaca54b40441bc8a1bccc733e3ca43",
            ].map((id, i) => (
              <img
                key={i}
                src={`https://i.pinimg.com/736x/${id}.jpg`}
                className="w-full h-48 object-cover rounded-3xl shadow-xl"
                alt=""
              />
            ))}
          </div>
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="w-full lg:w-[60%] flex flex-col gap-6 text-center lg:text-left px-6 lg:px-0 lg:pl-20">

          <h3 className="font-semibold italic font-serif text-[#7d8d2a] text-3xl sm:text-4xl">
            Grandmother&apos;s Masala Legacy
          </h3>

          <p className="text-lg text-[#8b7355] max-w-xl mx-auto lg:mx-0">
            In the heart of every Indian home burns a quiet flame – the kitchen stove
            where grandmothers weave magic with their hands. These are not just
            recipes; they are stories passed down through generations, whispered
            over crackling mustard seeds and swirling cumin.
          </p>

          <p className="text-lg text-[#8b7355] max-w-xl mx-auto lg:mx-0">
            These authentic recipes aren&apos;t from fancy restaurants or trendy books.
            They&apos;re from real homes – Rajasthani kitchens with earthy dal baati,
            South Indian homes fragrant with coconut sambar, Bengali tables sweet
            with rasgulla dreams. No shortcuts, no fusions – just pure,
            time-honored flavors that connect us to our roots.
          </p>

          {/* ================= BUTTON ================= */}
          <div className="pt-16 flex justify-center lg:justify-start">
            <div className="w-full max-w-xl flex justify-end">
             <button className="
  inline-flex
  items-center
  justify-center
  min-h-[30px]
  min-w-[150px]
  px-24
  bg-gradient-to-r
  from-[#8b7355]
  to-[#4a3728]
  hover:from-[#6b4e3d]
  hover:to-[#4a3728]
  text-[#f6ede8]

  font-semibold
  text-base
  shadow-lg
  hover:shadow-xl
  transition-all
">
  Explore More
</button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
