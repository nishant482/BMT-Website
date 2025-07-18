
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function VideoHeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="https://readdy.ai/api/search-image?query=Modern%20electronics%20manufacturing%20facility%20with%20advanced%20production%20lines%2C%20automated%20assembly%20equipment%20for%20mobile%20chargers%20and%20electronic%20components%2C%20professional%20industrial%20environment%20with%20blue%20lighting&width=1920&height=1080&seq=bmt-video-poster-1&orientation=landscape"
        >
          <source src="./BMT-profile-1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-blue-800/40"></div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <div className={`transform transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            <span className="block text-white">Welcome to</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-300">
              BMT – Electrinno Topology Industries
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-4xl mx-auto">
            Supplying quality electronics to OEMs worldwide. Specialized in Mobile Chargers, 
            Car Chargers, Power Banks, USB Cables, and cutting-edge IoT products.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/products"
              className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-12 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg whitespace-nowrap"
            >
              <span className="flex items-center">
                Explore Products
                <i className="ri-arrow-right-line ml-2 transition-transform group-hover:translate-x-1"></i>
              </span>
            </Link>
            <Link 
              href="/contact"
              className="group border-2 border-white text-white hover:bg-white hover:text-blue-900 px-12 py-4 rounded-lg font-semibold transition-all duration-300 text-lg whitespace-nowrap"
            >
              <span className="flex items-center">
                Get Quote
                <i className="ri-calculator-line ml-2"></i>
              </span>
            </Link>
          </div>
        </div>

        {/* Floating Stats */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 mb-5 transform transition-all duration-1000 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="text-3xl font-bold text-orange-400 mb-2">50+</div>
            <div className="text-sm text-gray-200">Successful Clients</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="text-3xl font-bold text-blue-300 mb-2">14+</div>
            <div className="text-sm text-gray-200">Years of experience with proud</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="text-3xl font-bold text-green-400 mb-2">1200+</div>
            <div className="text-sm text-gray-200">Colleagues & counting more daily</div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300">
            <div className="text-3xl font-bold text-yellow-400 mb-2">24/7</div>
            <div className="text-sm text-gray-200">Quality Support</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
