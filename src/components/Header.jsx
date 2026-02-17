import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Logo from '../assets/Logo1.png'

const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="fixed top-0 w-full bg-black/95 backdrop-blur-sm z-50 border-b border-gray-800">
      <div className="container mx-auto flex justify-between px-16 p-2 items-center">
        <div className="flex items-center  bg-yellow-400">
          <img onClick={() => navigate('/')} src={Logo} alt="The Next Millionaire" className="h-18 w-auto pointer cursor-pointer" />        </div>
        <button onClick={() => navigate('/login')} className="bg-white text-black rounded-md font-semibold hover:bg-gray-200 transition">
          Login
        </button>
      </div>
    </header>
  );
};

export default Header;