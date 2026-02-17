import React, { useState } from 'react';

const LoginPage = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', formData, 'Remember:', rememberMe);
    // Handle login logic here
  };

  return (
    <div className="min-h-screen  bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500 opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 opacity-20 blur-3xl"></div>
      
      {/* Decorative Yellow Stripes */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 transform -skew-y-6 origin-top-left"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-tr from-yellow-400 to-yellow-600 transform skew-y-6 origin-bottom-left"></div>

      {/* Login Card */}
      <div className="bg-gradient-to-br from-yellow-900/40 to-yellow-800/30 backdrop-blur-sm rounded-2xl p-8 w-full max-w-md shadow-2xl border border-yellow-600/30 relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-full flex items-center justify-center shadow-xl">
                <span className="text-3xl">💰</span>
              </div>
              <div className="absolute -top-2 -right-2 bg-black rounded-full p-1">
                <span className="text-yellow-500 text-xl">📈</span>
              </div>
            </div>
          </div>
          <h1 className="text-yellow-500 text-sm font-semibold tracking-wider mb-1">THE NEXT</h1>
          <h2 className="text-yellow-500 text-2xl font-bold tracking-wide">MILLIONAIRE</h2>
        </div>

        {/* Heading */}
        <h3 className="text-black text-xl font-bold text-center mb-6">LOGIN TO YOUR ACCOUNT</h3>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
              required
            />
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-400 text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-black text-sm">Remember me</span>
            </label>

            <a href="#" className="text-yellow-500 text-sm hover:text-yellow-400 transition">
              Forgot password ?
            </a>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full bg-black text-yellow-500 font-bold py-3 rounded-lg hover:bg-gray-900 transition shadow-lg text-lg"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;