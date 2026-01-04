import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      login({
        email: formData.email,
        role: 'admin'
      });
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      {/* Left Side */}
      <div className="hidden md:flex md:w-1/3 bg-[#3a2116] items-center justify-center">
        <h1 className="text-white text-4xl font-bold tracking-wide">
          Admin Panel
        </h1>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center bg-[#fefefe] px-4 py-12">
        <div className="w-full max-w-md">
          <h3 className="text-3xl font-bold text-center mb-10 text-[#3a2116]">
            Admin Login
          </h3>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              placeholder="Admin email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg ${
                errors.password ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

            <button
              type="submit"
              className="w-full bg-[#3a2116] text-white py-3 rounded-lg font-semibold
             hover:bg-[#2b180f] transition"
            >
              Login as Admin
            </button>
          </form>

          <p className="text-center mt-6 text-sm">
            Want to create an admin account?{' '}
            <Link to="/admin/register" className="text-[#3a2116] font-semibold hover:underline">
              Register as Admin
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
