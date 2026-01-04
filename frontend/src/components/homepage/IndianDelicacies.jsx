

export default function IndianDelicacies() {
  return (
    <section className="bg-[#fefefe] py-24 px-4 overflow-hidden">
      {/* ================= HEADING ================= */}
      <h2 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#a87625] text-center mb-24">
        Authentic Indian Delicacies
      </h2>

      {/* ================= MAIN LAYOUT ================= */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* ================= DESKTOP IMAGES ================= */}
        <div className="hidden lg:flex justify-start">
          <div className="grid grid-cols-2 gap-2 max-w-md">

            <img
              src="https://i.pinimg.com/1200x/7f/6d/3e/7f6d3ebdca842e61864b698a277c5418.jpg"
              alt=""
              className="w-full h-48 object-cover rounded-tr-3xl rounded-bl-3xl shadow-lg"
            />

            <img
              src="https://i.pinimg.com/736x/b1/3b/7c/b13b7c679f089ec0e996509faf583fa6.jpg"
              alt=""
              className="w-full h-40 mt-8 object-cover rounded-tl-3xl rounded-br-3xl shadow-lg"
            />

            <img
              src="https://i.pinimg.com/736x/01/61/50/016150ee8eb9d4e2238a316f5170879e.jpg"
              alt=""
              className="w-full h-40 object-cover rounded-tl-3xl rounded-br-3xl shadow-lg"
            />

            <img
              src="https://i.pinimg.com/1200x/1b/da/ca/1bdaca54b40441bc8a1bccc733e3ca43.jpg"
              alt=""
              className="w-full h-48 object-cover rounded-tr-3xl rounded-bl-3xl shadow-lg"
            />

          </div>
        </div>

        {/* ================= MOBILE IMAGE ================= */}
        <div className="lg:hidden flex justify-center">
          <img
            src="https://i.pinimg.com/736x/7f/6d/3e/7f6d3ebdca842e61864b698a277c5418.jpg"
            alt=""
            className="w-full max-w-sm aspect-square object-cover rounded-3xl shadow-lg"
          />
        </div>

        {/* ================= RIGHT CONTENT ================= */}
        <div className="flex flex-col gap-6 text-center lg:text-left">
          <h3 className="font-serif italic text-[#7d8d2a] text-3xl sm:text-4xl">
            Grandmother&apos;s Masala Legacy
          </h3>

          <p className="text-lg text-[#8b7355] max-w-xl mx-auto lg:mx-0">
            In the heart of every Indian home burns a quiet flame – the kitchen
            stove where grandmothers weave magic with their hands. These are not
            just recipes; they are stories passed down through generations.
          </p>

          <p className="text-lg text-[#8b7355] max-w-xl mx-auto lg:mx-0">
            From Rajasthani dal baati to coconut-rich sambars and Bengali sweets,
            these are time-honored flavors with no shortcuts — only tradition.
          </p>

          {/* ================= BUTTON (UNCHANGED) ================= */}
          <div className="pt-10 flex justify-center lg:justify-end">
            <button
              className="
              
                       bg-gradient-to-r from-[#8b7355] to-[#4a3728] 
                       hover:from-[#6b4e3d] hover:to-[#4a3728] 
                       text-[#f6ede8] font-semibold shadow-lg 
                       hover:shadow-xl transition-all duration-300 ease-in-out 
                       px-10 py-1 text-lg text-center rounded-sm block"
              
            >
              Explore More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

