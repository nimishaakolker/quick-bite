import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function CuisineComponent() {
  const [quantity, setQuantity] = useState(2);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedDish, setSelectedDish] = useState(0);

  const sizes = ['S', 'M', 'L'];

  const dishes = [
    {
      id: 0,
      name: 'Healthy Salad',
      price: 24.0,
      description:
        'Experience a symphony of crisp greens, vibrant vegetables, and premium ingredients. Packed with 27 essential vitamins and minerals, protein, healthy fats, herbs, and olive oil.',
      src: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop',
      delay: 0,
    },
    {
      id: 1,
      name: 'Fresh Salad Bowl',
      price: 22.0,
      description:
        'A delightful mix of garden-fresh lettuce, cherry tomatoes, cucumbers, and carrots topped with a zesty vinaigrette. Perfect for a light and nutritious meal.',
      src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150&h=150&fit=crop',
      delay: 0.05,
    },
    {
      id: 2,
      name: 'Gourmet Soup',
      price: 18.0,
      description:
        'Rich and creamy soup made with organic vegetables and aromatic herbs. Slow-cooked to perfection for maximum flavor and nutrition.',
      src: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=150&h=150&fit=crop',
      delay: 0.1,
    },
    {
      id: 3,
      name: 'Burger Deluxe',
      price: 26.0,
      description:
        'Juicy beef patty with fresh lettuce, tomatoes, pickles, and our special sauce on a toasted brioche bun. Served with crispy fries.',
      src: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=150&h=150&fit=crop',
      delay: 0.15,
    },
    {
      id: 4,
      name: 'Asian Noodles',
      price: 20.0,
      description:
        'Authentic stir-fried noodles with fresh vegetables, tender chicken, and our signature teriyaki sauce. A perfect blend of savory flavors.',
      src: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?w=150&h=150&fit=crop',
      delay: 0.2,
    },
    {
      id: 5,
      name: 'Vegetarian Pizza',
      price: 28.0,
      description:
        'Hand-tossed pizza with mozzarella cheese, bell peppers, mushrooms, olives, and fresh basil. Baked to perfection in a wood-fired oven.',
      src: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=150&h=150&fit=crop',
      delay: 0.25,
    },
    {
      id: 6,
      name: 'Fruit Salad',
      price: 16.0,
      description:
        'A refreshing medley of seasonal fruits including strawberries, blueberries, kiwi, and mango. Drizzled with honey and lime juice.',
      src: 'https://images.unsplash.com/photo-1564093497595-593b96d80180?w=150&h=150&fit=crop',
      delay: 0.3,
    },
    {
      id: 7,
      name: 'Caesar Salad',
      price: 21.0,
      description:
        'Classic romaine lettuce tossed with parmesan cheese, croutons, and creamy Caesar dressing. Topped with grilled chicken breast.',
      src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150&h=150&fit=crop',
      delay: 0.35,
    },
    {
      id: 8,
      name: 'Sushi Platter',
      price: 32.0,
      description:
        'Fresh assortment of nigiri and maki rolls featuring salmon, tuna, and avocado. Served with wasabi, ginger, and soy sauce.',
      src: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=150&h=150&fit=crop',
      delay: 0.4,
    },
    {
      id: 9,
      name: 'Pasta Carbonara',
      price: 25.0,
      description:
        'Creamy Italian pasta with crispy pancetta, parmesan cheese, and black pepper. Made with farm-fresh eggs and premium ingredients.',
      src: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=150&h=150&fit=crop',
      delay: 0.45,
    },
    {
      id: 10,
      name: 'Tacos Supreme',
      price: 19.0,
      description:
        'Three soft flour tortillas filled with seasoned beef, fresh lettuce, cheese, salsa, and sour cream. A Mexican favorite.',
      src: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=150&h=150&fit=crop',
      delay: 0.5,
    },
    {
      id: 11,
      name: 'Greek Wrap',
      price: 23.0,
      description:
        'Warm pita wrap filled with grilled chicken, feta cheese, olives, tomatoes, and tzatziki sauce. Mediterranean delight.',
      src: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=150&h=150&fit=crop',
      delay: 0.55,
    },
  ];

  const currentDish = dishes[selectedDish];
  const sideDishes = dishes.filter((dish) => dish.id !== selectedDish);

  if (!currentDish) return null; // safety guard

  return (
    <div className="min-h-screen w-full bg-[#fefefe] flex flex-col px-4 md:px-16">
      {/* Title */}
      <h2 className="text-4xl md:text-6xl font-extrabold text-[#a87625] text-center mb-10">
        World of Flavourful Cuisines
      </h2>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-center justify-center">
        {/* Left Side */}
        <div className="flex-1 max-w-lg">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="space-y-4 "
          >
            <div className="h-14 sm:hidden"></div>
            {/* Title & Price */}
            <motion.div className="relative">
             <motion.h1
  key={`title-${currentDish.id}`}
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
  className="font-bold text-[#44300F] leading-tight "
>
  <span className="block text-4xl md:text-5xl font-script italic">
    {currentDish.name.split(' ')[0]}
  </span>

  <span className="block text-5xl md:text-7xl font-script italic mt-1">
    {currentDish.name.split(' ')[1]}
  </span>
</motion.h1>


                 <div className="h-15"></div>
              {/* Price Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.6, duration: 0.9, type: 'spring', stiffness: 150 }}
                className="absolute right-0 top-0 w-24 h-24 md:w-28 md:h-28 rounded-full flex flex-col items-center justify-center shadow-xl"
                style={{
                  backgroundColor: '#7d8d2a',
                  border: '2px solid rgba(255,255,255,0.3)',
                }}
              >
                <div className="absolute inset-0 rounded-full border-4 border-white opacity-40 scale-105"></div>
                <div className="absolute inset-0 rounded-full border-2 border-white opacity-20 scale-110 rotate-12"></div>
                <span className="text-white text-xs uppercase tracking-widest font-medium">Price</span>
                <span className="text-white text-lg md:text-3xl font-bold leading-none">₹{currentDish.price}</span>
              </motion.div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.8 }}
              className="mt-4"
            >
              <div className="bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
                <p className="text-[#8b7355] text-base leading-relaxed">{currentDish.description}</p>
              </div>
            </motion.div>
                 
                 <div className="h-10"></div>
            {/* Size Selection */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-4"
            >
              <p className="text-gray-700 mb-3 font-medium">Select Size:</p>
              <div className="flex gap-3">
                {sizes.map((size) => (
                  <motion.button
                    key={size}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedSize(size)}
                    className={`w-10 h-10 rounded-full font-bold text-md transition-all ${
                      selectedSize === size
                        ? 'bg-[#E7A545] text-white shadow-lg'
                        : 'bg-gray-100 text-[#634f36] hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </motion.button>
                ))}
              </div>
            </motion.div>

                 <div className="h-10"></div>
            {/* Quantity + Order */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center gap-4 mt-5 flex-wrap"
            >
              <div className="flex items-center border-2 border-gray-300 overflow-hidden bg-white py-0.5 px-1 rounded-lg font-semibold text-sm shadow-lg hover:shadow-xl justify-center gap-1">
                <motion.button
                  whileHover={{ backgroundColor: '#f3f4f6' }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-1 text-gray-600 text-xl font-bold"
                >
                  -
                </motion.button>
                <span className="px-4 py-2 w-10 text-center justify-center-safe font-bold text-base">{quantity}</span>
                <motion.button
                  whileHover={{ backgroundColor: '#f3f4f6' }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-gray-600 text-xl font-bold"
                >
                  +
                </motion.button>
              </div>

                 <div className="h-10"></div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#8b7355] to-[#4a3728] hover:from-[#6b4e3d] hover:to-[#4a3728] text-[#f6ede8] py-3 px-16 font-semibold text-sm shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out flex items-center justify-center  w-1/3 h-8"
              >
                Order Now
              </motion.button>
            </motion.div>

                 <div className="h-10"></div>
            {/* Extra Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="mt-8 text-left"
            >
              <p className="text-gray-400 text-xs">Stay Healthy</p>
              <p className="font-bold text-[#4a3728] text-base">Free Delivery</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex flex-col lg:flex-row lg:justify-center lg:items-center gap-8 w-full">
          {/* Desktop Circle */}
          <div className="hidden lg:block relative w-[700px] h-[700px]">
            {/* Main Dish */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
              className="absolute z-20"
              style={{ left: '42%', top: '43%', transform: 'translate(-50%, -50%)' }}
            >
              <img
                src={currentDish.src}
                alt={currentDish.name}
                className="w-54 h-54 rounded-full object-cover shadow-xl border-2 border-white"
              />
            </motion.div>

            {/* Side Dishes */}
            {sideDishes.map((dish, index) => {
              const totalDishes = sideDishes.length;
              const angleStep = 360 / totalDishes;
              const angle = angleStep * index;
              const radius = 230;
              const angleRad = (angle * Math.PI) / 180;
              const x = radius * Math.cos(angleRad);
              const y = radius * Math.sin(angleRad);

              return (
                <motion.div
                  key={dish.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    opacity: { delay: 0.6 + dish.delay },
                    scale: { delay: 0.6 + dish.delay, type: 'spring' },
                  }}
                  whileHover={{ scale: 1.2, zIndex: 30 }}
                  onClick={() => setSelectedDish(dish.id)}
                  className="absolute cursor-pointer z-10"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  <motion.img
                    animate={{ y: [0, -10, 0] }}
                    src={dish.src}
                    alt={dish.name}
                    className="w-28 h-28 rounded-full object-cover shadow-lg border-4 border-white"
                  />
                </motion.div>
              );
            })}
          </div>

          {/* Mobile / Tablet Stack */}
          <div className="flex flex-wrap gap-4 justify-center lg:hidden">
            {[currentDish, ...sideDishes].map((dish) => (
              <motion.img
                key={dish.id}
                src={dish.src}
                alt={dish.name}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedDish(dish.id)}
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-lg border-4 border-white cursor-pointer"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
