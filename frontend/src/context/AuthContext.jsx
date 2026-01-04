import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // 🔁 Restore auth on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem('authUser');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setIsLoggedIn(true);
    }
  }, []);

  // ✅ LOGIN (user or admin)
  const login = (userData) => {
    /**
     * userData example:
     * {
     *   email: "test@gmail.com",
     *   role: "user" | "admin"
     * }
     */
    setUser(userData);
    setIsLoggedIn(true);
    localStorage.setItem('authUser', JSON.stringify(userData));
  };

  // 🚪 LOGOUT
  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('authUser');
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
