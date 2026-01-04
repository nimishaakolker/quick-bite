import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { isLoggedIn, user, logout } = useAuth();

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
      {/* ================= NAVBAR ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-4'
            : 'bg-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex justify-between items-center">
          {/* Brand */}
          <Link to="/" onClick={closeMenus}>
            <h1 className="font-bold text-[#3a2116] text-3xl md:text-4xl">
              QuickBite
            </h1>
          </Link>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="hidden md:flex items-center gap-12">
            <Link to="/" className={linkClass}>Home</Link>
            <Link to="/cuisines" className={linkClass}>Cuisines</Link>
            <Link to="/restaurants" className={linkClass}>Restaurants</Link>
            <Link to="/about" className={linkClass}>About</Link>
            <Link to="/contact" className={linkClass}>Contact</Link>

            {isLoggedIn ? (
              <div className="relative">
                <button onClick={() => setIsProfileOpen(!isProfileOpen)}>
                  <div className="w-10 h-10 bg-[#E7A545] rounded-full flex items-center justify-center text-white text-xl font-bold">
                    {user?.email?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-4 w-48 bg-white rounded-xl shadow-2xl border z-50">
                    <p className="px-4 py-3 text-sm text-gray-700 truncate">
                      {user?.email}
                    </p>
                    <hr />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm font-semibold text-[#3a2116] hover:bg-gray-100"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/user/login" className={linkClass}>Login</Link>
            )}
          </nav>

          {/* ================= MOBILE TOGGLE ================= */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl text-[#3a2116] relative z-[60]"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-500 ${
          isOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-black/50" onClick={closeMenus} />

        <div
          className={`absolute top-0 right-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-500 ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          } px-8 py-10`}
        >
          {/* ================= MOBILE PROFILE ================= */}
          {isLoggedIn && (
            <div className="flex justify-center mt-16 mb-10 relative">
              <button onClick={() => setIsProfileOpen(!isProfileOpen)}>
                <div className="w-14 h-14 bg-[#E7A545] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {user?.email?.charAt(0).toUpperCase() || 'U'}
                </div>
              </button>

              {isProfileOpen && (
                <div className="absolute top-16 w-48 bg-white rounded-xl shadow-2xl border z-50">
                  <p className="px-4 py-3 text-sm text-gray-700 truncate text-center">
                    {user?.email}
                  </p>
                  <hr />
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-3 text-sm font-semibold text-[#3a2116] hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* ================= MOBILE LINKS ================= */}
          <div className="flex flex-col gap-6 text-center">
            <Link to="/" className={linkClass} onClick={closeMenus}>Home</Link>
            <Link to="/cuisines" className={linkClass} onClick={closeMenus}>Cuisines</Link>
            <Link to="/restaurants" className={linkClass} onClick={closeMenus}>Restaurants</Link>
            <Link to="/about" className={linkClass} onClick={closeMenus}>About</Link>
            <Link to="/contact" className={linkClass} onClick={closeMenus}>Contact</Link>

            {!isLoggedIn && (
              <Link to="/login" className={linkClass} onClick={closeMenus}>
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
