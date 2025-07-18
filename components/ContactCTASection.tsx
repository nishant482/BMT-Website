
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

export default function ContactCTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Professional%20customer%20service%20and%20business%20communication%20environment%20for%20electronics%20manufacturing%20company%2C%20customer%20support%20representatives%20with%20OEM%20partners%2C%20modern%20corporate%20office%20setting&width=1920&height=1080&seq=bmt-contact-cta-bg-1&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="mb-6">
              <span className="bg-orange-500/20 text-orange-400 px-6 py-3 rounded-full text-sm font-medium border border-orange-400/30">
                🤝 Get In Touch
              </span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
              Get In Touch With
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-300">
                Our Expert Agents
              </span>
            </h2>
            
            <p className="text-xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
              Ready to source quality electronics for your OEM business? Our expert team is here 
              to help you find the perfect solutions for Mobile Chargers, Car Chargers, Power Banks, 
              USB Cables, and IoT products.
            </p>
          </div>

          {/* Contact Options */}
          <div className={`grid md:grid-cols-3 gap-8 mb-12 transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <i className="ri-phone-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Call Us Now</h3>
              <p className="text-gray-300 mb-4">Speak with our sales team</p>
              <a 
                href="tel:+919876543210"
                className="text-2xl font-bold text-orange-400 hover:text-orange-300 transition-colors"
              >
                +91 90733 00008
              </a>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <i className="ri-mail-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">Email Us</h3>
              <p className="text-gray-300 mb-4">Get detailed quotations</p>
              <a 
                href="mailto:sales@bmtelectrinno.com"
                className="text-lg font-semibold text-blue-300 hover:text-blue-200 transition-colors"
              >
               sales@bmtindiatech .in
              </a>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <i className="ri-whatsapp-line text-white text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold mb-4">WhatsApp</h3>
              <p className="text-gray-300 mb-4">Quick response guaranteed</p>
              <a 
                href="https://wa.me/9073300008?text=Hi, I'm interested in BMT electronics products for OEM. Can you help me?"
                className="text-lg font-semibold text-green-400 hover:text-green-300 transition-colors"
              >
                Chat with us
              </a>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
              <Link 
                href="/contact"
                className="group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-10 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-2xl text-lg whitespace-nowrap"
              >
                <span className="flex items-center">
                  Get Free Quote
                  <i className="ri-arrow-right-line ml-2 transition-transform group-hover:translate-x-1"></i>
                </span>
              </Link>
              
              <Link 
                href="/products"
                className="group border-2 border-white text-white hover:bg-white hover:text-blue-900 px-10 py-4 rounded-lg font-semibold transition-all duration-300 text-lg whitespace-nowrap"
              >
                <span className="flex items-center">
                  View Products
                  <i className="ri-product-hunt-line ml-2"></i>
                </span>
              </Link>
            </div>

            {/* Availability Notice */}
            <div className="bg-green-500/20 backdrop-blur-lg border border-green-400/30 rounded-2xl p-6 inline-block">
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-3 animate-pulse"></div>
                <span className="text-green-400 font-medium">
                  Our sales team is online now - Average response time: 2 hours
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
