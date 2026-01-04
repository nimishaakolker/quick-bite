import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { emailRegex, passwordRegex } from '../utils/validators';

const UserLogin = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Live validation while typing
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    let error = '';
    if (name === 'email') {
      if (!value.trim()) error = 'Email is required';
      else if (!emailRegex.test(value)) error = 'Enter a valid email address';
    }
    if (name === 'password') {
      if (!value) error = 'Password is required';
      else if (!passwordRegex.test(value))
        error = 'Min 8 chars, uppercase, lowercase, number & special char required';
    }
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email))
      newErrors.email = 'Enter a valid email address';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (!passwordRegex.test(formData.password))
      newErrors.password =
        'Min 8 chars, uppercase, lowercase, number & special char required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, password: formData.password })
      });
      const data = await res.json();

      if (!res.ok) {
        // show server error
        setErrors({ general: data.msg || 'Login failed' });
        setLoading(false);
        return;
      }

      // Save token & user info via AuthContext
      login({ token: data.token, user: data.user });

      // Redirect to homepage
      navigate('/');
    } catch (err) {
      console.error(err);
      setErrors({ general: 'Server error. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      {/* Left Image */}
      <div className="hidden md:flex md:w-1/3 bg-[#E7A545] items-center justify-center">
        <img
          src="/images/biryani-removebg-preview.png"
          alt="Biryani"
          className="w-4/5 max-w-sm object-contain drop-shadow-2xl"
        />
      </div>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center bg-[#fefefe] px-6 py-12">
        <div className="w-full max-w-md">
          <h3 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-[#a87625]">
            Welcome Back to QuickBite
          </h3>

          {errors.general && (
            <p className="text-red-500 text-center mb-4">{errors.general}</p>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={`w-full px-4 py-3 border rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-[#f4c17b]
                  ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`w-full px-4 py-3 border rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-[#f4c17b]
                  ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#E7A545] text-white font-semibold py-3 rounded-lg
                         shadow-lg hover:bg-[#d4963a] hover:shadow-xl
                         transition-all duration-300"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-center mt-6 text-sm text-gray-600">
            Don&apos;t have an account?{' '}
            <Link
              to="/user/register"
              className="text-[#E7A545] font-medium hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
