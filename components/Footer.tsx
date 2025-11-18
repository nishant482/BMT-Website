'use client';

import Link from 'next/link';

export default function Footer() {
  const products = [
    'Mobile Chargers',
    'Car Chargers',
    'Power Banks',
    'USB Cables',
    'IoT Products',
    'Custom Electronics'
  ];

  const quickLinks = [
    'About',
    'Products',
    'Catalogues',
    'Contact'
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">BMT </h3>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              BMT specializes in manufacturing Mobile Chargers, Car Chargers, Power Banks, USB Cables, and IoT products for leading OEMs and distributors worldwide.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6 text-sm text-gray-300">
              <div className="flex items-center">
                <i className="ri-phone-line text-orange-400 mr-3"></i>
                +91 90733 00008
              </div>
              <div className="flex items-center">
                <i className="ri-mail-line text-orange-400 mr-3"></i>
                sales@bmtindiatech.in
              </div>
              <div className="flex items-start">
                <i className="ri-map-pin-line text-orange-400 mr-3 mt-1"></i>
                C-123, Noida Sector-63, India
              </div>
            </div>

            {/* Social Links */}
        <div className="flex space-x-4">
  {[
    { name: "linkedin", url: "https://www.linkedin.com/company/bmt-india-technologies/" },
    { name: "youtube", url: "https://www.youtube.com/watch?v=aq-fuoYVcAc" },
    { name: "instagram", url: "https://www.instagram.com/bmt_india_technologies/" },
  ].map((platform) => (
    <a
      key={platform.name}
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 bg-gray-800 hover:bg-orange-600 rounded-lg flex items-center justify-center transition-colors"
      aria-label={platform.name}
    >
      <i className={`ri-${platform.name}-fill`}></i>
    </a>
  ))}
</div>

          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Products</h4>
            <ul className="space-y-3 text-sm">
              {products.map((product, index) => (
                <li key={index}>
                  <Link href="/products" className="text-gray-300 hover:text-orange-400 transition-colors">
                    {product}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm mb-8">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={`/${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-gray-300 hover:text-orange-400 transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div className="bg-gray-800 rounded-lg p-4">
              <h5 className="font-semibold mb-2">Get Updates</h5>
              <p className="text-gray-400 text-sm mb-4">
                Subscribe to receive latest updates & offers.
              </p>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 text-sm"
                />
                <button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-r-lg transition-colors text-white text-sm"
                >
                  <i className="ri-send-plane-line"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 BMT . All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/quality-policy" className="text-gray-400 hover:text-white transition-colors">
                Quality Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
