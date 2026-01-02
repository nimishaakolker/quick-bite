import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { isLoggedIn, user, logout } = useAuth();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
    setIsOpen(false);
  };

  const closeMenus = () => {
    setIsOpen(false);
    setIsProfileOpen(false);
  };

  const linkClass =
    "text-[#3a2116] text-lg font-bold relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-1 after:bg-[#a63a24] after:transition-all hover:after:w-full";

  return (
    <>
      {/* Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-4'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex justify-between items-center">
          {/* Brand */}
          <Link to="/" onClick={closeMenus}>
            <h1 className="font-bold transition-all duration-500 text-[#3a2116] text-3xl md:text-4xl">
              QuickBite
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            <Link to="/" className={linkClass} onClick={closeMenus}>Home</Link>
            <Link to="/cuisines" className={linkClass} onClick={closeMenus}>Cuisines</Link>
            <Link to="/restaurants" className={linkClass} onClick={closeMenus}>Restaurants</Link>
            <Link to="/about" className={linkClass} onClick={closeMenus}>About</Link>
            <Link to="/contact" className={linkClass} onClick={closeMenus}>Contact</Link>

            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-3 text-[#3a2116] font-bold focus:outline-none"
                >
                  <div className="w-10 h-10 bg-[#E7A545] rounded-full flex items-center justify-center text-white text-xl font-bold shadow-md">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <span>Profile</span>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-4 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 z-50">
                    <div className="py-3">
                      <p className="px-4 py-2 text-sm text-gray-700 truncate">
                        {user?.email || 'User'}
                      </p>
                      <hr className="my-2" />
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className={linkClass} onClick={closeMenus}>
                Login
              </Link>
            )}
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl text-[#3a2116] z-50"
            aria-label="Toggle menu"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/50"
          onClick={closeMenus}
        />

        {/* Sidebar */}
        <div
          className={`absolute top-0 right-0 h-full w-60 bg-white shadow-2xl transform transition-transform duration-500 flex flex-col px-8 py-10 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Menu Items - vertically centered with top spacing */}
          <div className="flex flex-col gap-6 flex-1 justify-center items-center pt-20">
            <Link to="/" className={linkClass} onClick={closeMenus}>Home</Link>
            <Link to="/cuisines" className={linkClass} onClick={closeMenus}>Cuisines</Link>
            <Link to="/restaurants" className={linkClass} onClick={closeMenus}>Restaurants</Link>
            <Link to="/about" className={linkClass} onClick={closeMenus}>About</Link>
            <Link to="/contact" className={linkClass} onClick={closeMenus}>Contact</Link>
            <Link to="/login" className={linkClass} onClick={closeMenus}>Login</Link>
          </div>

          {/* Auth Section at bottom */}
          <div className="mt-auto border-t border-gray-200 pt-6">
            {isLoggedIn ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-[#E7A545] rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="font-bold text-[#3a2116]">Profile</p>
                    <p className="text-sm text-gray-600 truncate">{user?.email || 'User'}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left py-3 text-red-600 font-bold hover:text-red-700"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className={linkClass + " block text-left"}
                onClick={closeMenus}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Close profile dropdown on outside click */}
      {isProfileOpen && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          onClick={() => setIsProfileOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
