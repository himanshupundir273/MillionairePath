import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Headphones, ArrowLeft, TrendingUp } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const RegistrationPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email';
    if (!formData.mobile.trim()) newErrors.mobile = 'Mobile number is required';
    else if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = 'Enter valid 10-digit number';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 characters required';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    console.log('Registration submitted:', formData);
    // TODO: Call your registration API here
    // On success, navigate to dashboard or login:
    // navigate('/login');
  };

  const inputClass = (field) =>
    `w-full rounded-xl px-4 py-3 text-white placeholder-gray-500 font-medium focus:outline-none transition-all duration-200 bg-gray-800 border ${
      errors[field]
        ? 'border-red-500 focus:border-red-400 focus:ring-1 focus:ring-red-500'
        : 'border-gray-700 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
    }`;

  return (
    <>
    <Header/>
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #111100 50%, #0a0a0a 100%)' }}
    >
      {/* ── Background decorations ── */}
      <div
        className="absolute top-0 left-0 w-full h-1 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, #d4aa00, transparent)' }}
      />
      <div
        className="absolute top-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,170,0,0.07) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,170,0,0.07) 0%, transparent 70%)' }}
      />
      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,170,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,170,0,1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {/* Diagonal stripes top-left */}
      <div
        className="absolute top-0 left-0 w-96 h-96 opacity-30 pointer-events-none"
        style={{
          background:
            'repeating-linear-gradient(45deg, rgba(212,170,0,0.05) 0px, rgba(212,170,0,0.05) 2px, transparent 2px, transparent 20px)',
        }}
      />

      {/* ── Top Nav ── */}
      <nav
        className="relative z-10 flex items-center justify-between px-6 py-4"
        style={{ borderBottom: '1px solid rgba(212,170,0,0.1)' }}
      >
      </nav>

      {/* ── Page Content ── */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-3xl">

          {/* Page heading */}
          <div className="">
            
            <p
              className="text-2xl font-black tracking-tight "
              style={{
                background: 'linear-gradient(90deg, #d4aa00 0%, #f5d060 50%, #d4aa00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Basic Information
            </p>
          </div>

          {/* ── Form Card ── */}
          <div
            className="rounded-2xl p-4 px-2 relative overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, #1c1c1c 0%, #141414 60%, #1a1500 100%)',
              border: '1px solid rgba(212,170,0,0.18)',
              boxShadow: '0 0 60px rgba(212,170,0,0.08), 0 30px 60px rgba(0,0,0,0.6)',
            }}
          >
            {/* Card inner glow */}
            <div
              className="absolute -top-20 -right-20 w-56 h-56 rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(212,170,0,0.1) 0%, transparent 70%)' }}
            />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">

              {/* Row 1 — First & Last Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    First Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter First name"
                    className={inputClass('firstName')}
                  />
                  {errors.firstName && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <span>⚠</span> {errors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Last Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Enter Last name"
                    className={inputClass('lastName')}
                  />
                  {errors.lastName && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <span>⚠</span> {errors.lastName}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 2 — Email & Mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Email <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className={inputClass('email')}
                  />
                  {errors.email && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <span>⚠</span> {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Mobile Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="10-digit phone number"
                    className={inputClass('mobile')}
                    maxLength={10}
                  />
                  {errors.mobile && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <span>⚠</span> {errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              {/* Row 3 — Password & Confirm Password */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Password <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Password"
                      className={`${inputClass('password')} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {showPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <span>⚠</span> {errors.password}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Confirm Password <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm Password"
                      className={`${inputClass('confirmPassword')} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      {showConfirmPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
                      <span>⚠</span> {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="relative px-16 py-4 rounded-xl font-black text-base tracking-widest uppercase overflow-hidden group transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #d4aa00 0%, #a07800 100%)',
                    color: '#000',
                    boxShadow: '0 0 30px rgba(212,170,0,0.4)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 55px rgba(212,170,0,0.65)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 30px rgba(212,170,0,0.4)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {/* Shimmer sweep */}
                  <span
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.4) 50%, transparent 80%)',
                      transition: 'opacity 0.3s',
                    }}
                  />
                  <span className="relative z-10">Submit</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* ── Floating Support Button ── */}
      <button
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl z-50 transition-all duration-200 hover:scale-110 active:scale-95"
        style={{
          background: 'linear-gradient(135deg, #d4aa00 0%, #8a6e00 100%)',
          boxShadow: '0 0 28px rgba(212,170,0,0.5)',
        }}
      >
        <Headphones className="w-6 h-6 text-black" strokeWidth={2} />
      </button>
    </div>
    <Footer/>
    </>
  );
};

export default RegistrationPage;