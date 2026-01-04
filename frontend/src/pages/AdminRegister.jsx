import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminRegister = () => {
  const [email, setEmail] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    login({ email, role: 'admin' });
    navigate('/admin/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fefefe]">
      <form
        onSubmit={handleRegister}
        className="bg-white shadow-xl p-10 rounded-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-[#3a2116] text-center">
          Register Admin
        </h2>

        <input
          type="email"
          placeholder="Admin email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 border rounded-lg mb-6"
          required
        />

        <button
          type="submit"
          className="w-full bg-[#3a2116] text-white py-3 rounded-lg font-semibold"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default AdminRegister;
