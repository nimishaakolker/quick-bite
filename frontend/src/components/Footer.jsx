// src/components/Footer.tsx
import React from 'react';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaTwitter, 
  FaHome, 
  FaUtensils, 
  FaStore, 
  FaHandshake 
} from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';

const Footer = () => {
  return (
    <footer className="bg-[#3a2116] text-[#f7ead9] mt-20 
        flex flex-col items-center justify-center 
        min-h-[200px] md:min-h-[300px] lg:min-h-[400px]
        "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-32 lg:px-12 flex flex-col justify-between h-full w-full">

        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12 justify-center text-center lg:text-left">
          
          {/* Brand Section */}
          <div className="flex flex-col gap-3 items-center lg:items-start">
            <h3 className="text-3xl sm:text-4xl font-bold text-[#f2c188] mb-4 flex items-center justify-center lg:justify-start gap-3">
              <FaUtensils className="text-4xl sm:text-5xl" />
              ReelEats
            </h3>
            <p className="text-sm sm:text-base opacity-90 leading-relaxed max-w-xs sm:max-w-sm">
              Delicious food delivered fast to your door. Enjoy the best cuisines from top restaurants.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center gap-3 lg:items-start">
            <h4 className="text-xl sm:text-2xl text-[#f2c188] mb-4 font-semibold">Quick Links</h4>
            <nav className="flex flex-col gap-1 items-center lg:items-start space-y-3">
              {[
                { href: "#", label: "Home", icon: FaHome },
                { href: "#cuisines", label: "Cuisines", icon: FaUtensils },
                { href: "#restaurants", label: "Restaurants", icon: FaStore },
                { href: "#", label: "Become a Partner", icon: FaHandshake },
              ].map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="flex items-center gap-2 text-sm sm:text-base opacity-80 hover:opacity-100 hover:translate-x-1 transition-all duration-200 group"
                >
                  <link.icon className="text-[#f2c188] text-lg group-hover:scale-110 transition-transform" />
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Follow Us & Contact */}
          <div className="flex flex-col gap-3 items-center lg:items-start">
            <h4 className="text-xl sm:text-2xl text-[#f2c188] mb-4 font-semibold">Follow Us</h4>
            <div className="flex flex-col gap-1 items-center lg:items-start space-y-3">
              {[
                { href: "#", label: "Facebook", icon: FaFacebookF },
                { href: "#", label: "Instagram", icon: FaInstagram },
                { href: "#", label: "Twitter", icon: FaTwitter },
                { href: "mailto:hello@reeleats.com", label: "hello@reeleats.com", icon: HiMail },
              ].map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  className="flex items-center gap-2 text-sm sm:text-base opacity-80 hover:opacity-100 hover:translate-x-1 transition-all duration-200 group break-words"
                >
                  <link.icon className="text-[#f2c188] text-lg group-hover:scale-110 transition-transform" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
               <div className='h-10'></div>
        {/* Bottom Copyright */}
        <div className="text-center  border-t border-[#7b4b2a] opacity-70 text-xs sm:text-sm  pb-4 md:pt-6 md:pb-6 lg:mt-18 lg:pb-8">
          <div className='h-5'></div>
          <p>&copy; 2025 ReelEats. All rights reserved. Made with ❤️ for food lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
