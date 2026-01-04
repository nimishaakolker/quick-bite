import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import UserLogin from "./pages/UserLogin";
import UserRegister from "./pages/UserRegister";  
import Navbar from "./components/homepage/Navbar";

import AdminLogin from "./pages/AdminLogin";   
import AdminRegister from "./pages/AdminRegister";

/* Layout with footer */
const Layout = ({ children }) => {
  return (
    <>
     <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

function App() {
  return (
    <Router>
    
        <Routes>
          <Route
            path="/"
            element={
              <Layout>
                <HomePage />
              </Layout>
            }
          />

          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/user/register" element={<UserRegister />} />
          
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<UserRegister />} />
        </Routes>
  
    </Router>
  );
}

export default App;
