
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
      <div className="w-full px-4 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-800 hover:text-blue-900 transition-colors">
        <Image 
  src="/Bmt-Electrinno-Logo_page-0001-300x136.jpg" 
  alt="BMT Logo" 
  width={130} 
  height={60} 
  priority 
/>
 </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">
              About Us
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">
              Products
            </Link>
            <Link href="/catalogues" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">
              Catalogues
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-800 transition-colors font-medium">
              Contact
            </Link>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center text-sm text-gray-600">
              <i className="ri-phone-line mr-2 text-blue-800"></i>
              <div>
                <div className="font-medium text-gray-900">+91 90733 00008</div>
                <div className="text-xs text-gray-500">Call Us Now</div>
              </div>
            </div>
            <Link 
              href="/contact"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-2xl text-gray-700`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100 bg-white">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-blue-800 font-medium py-2">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-blue-800 font-medium py-2">
                About Us
              </Link>
              <Link href="/products" className="text-gray-700 hover:text-blue-800 font-medium py-2">
                Products
              </Link>
              <Link href="/catalogues" className="text-gray-700 hover:text-blue-800 font-medium py-2">
                Catalogues
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-blue-800 font-medium py-2">
                Contact
              </Link>

              <div className="pt-4 space-y-3 border-t border-gray-100">
                <div className="flex items-center text-sm text-gray-600">
                  <i className="ri-phone-line mr-2 text-blue-800"></i>
              +91 90733 00008
                </div>
                <Link 
                  href="/contact"
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap block text-center"
                >
                  Get Quote
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
