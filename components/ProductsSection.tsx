'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function ProductsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleProductClick = (index: number) => {
    setActiveProduct(index);
    
    // Smooth scroll to the image
    if (imageRef.current) {
      imageRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start' // Aligns the top of the image with the top of the viewport
      });
      
      // Add slight offset to account for headers
      setTimeout(() => {
        window.scrollBy({
          top: -60, // Consistent offset for all devices to ensure image visibility
          behavior: 'smooth'
        });
      }, 300);
    }
  };

  const products = [
    {
      id: 1,
      title: 'Mobile Chargers',
      description: 'High-quality mobile chargers with fast charging technology, compatible with all major smartphone brands and OEM specifications.',
      features: ['Fast Charging Technology', 'Universal Compatibility', 'Safety Certified', 'OEM Customization'],
      image: 'https://readdy.ai/api/search-image?query=Professional%20mobile%20phone%20chargers%20collection%20including%20USB-C%2C%20lightning%2C%20and%20micro%20USB%20chargers%20with%20modern%20design%2C%20white%20background%2C%20product%20photography%20style%20for%20electronics%20manufacturing&width=500&height=300&seq=bmt-mobile-chargers-1&orientation=landscape',
      icon: 'ri-smartphone-line',
      color: 'from-blue-800 to-blue-900'
    },
    {
      id: 2,
      title: 'Car Chargers',
      description: 'Reliable automotive charging solutions with dual USB ports, quick charge capability, and safety features for OEM integration.',
      features: ['Dual USB Ports', 'Quick Charge 3.0', 'Safety Protection', 'Compact Design'],
      image: 'https://readdy.ai/api/search-image?query=Modern%20car%20chargers%20with%20dual%20USB%20ports%20and%20LED%20indicators%2C%20automotive%20charging%20accessories%20for%20vehicles%2C%20professional%20product%20photography%20with%20clean%20background&width=500&height=300&seq=bmt-car-chargers-1&orientation=landscape',
      icon: 'ri-car-line',
      color: 'from-green-600 to-green-700'
    },
    {
      id: 3,
      title: 'Power Banks',
      description: 'Portable power solutions with high-capacity batteries, multiple charging ports, and advanced safety features for mobile devices.',
      features: ['High Capacity Battery', 'Multiple Ports', 'LED Display', 'Portable Design'],
      image: 'https://readdy.ai/api/search-image?query=Premium%20power%20banks%20with%20LED%20display%20showing%20battery%20percentage%2C%20portable%20charging%20devices%20with%20multiple%20USB%20ports%2C%20modern%20electronics%20design%20for%20OEM%20manufacturing&width=500&height=300&seq=bmt-power-banks-1&orientation=landscape',
      icon: 'ri-battery-charge-line',
      color: 'from-orange-600 to-orange-700'
    },
    {
      id: 4,
      title: 'USB Cables & IoT Products',
      description: 'Durable USB cables and innovative IoT devices designed for reliability, performance, and seamless integration with modern electronics.',
      features: ['Durable Construction', 'High-Speed Data Transfer', 'IoT Connectivity', 'Custom Solutions'],
      image: 'https://readdy.ai/api/search-image?query=Various%20USB%20cables%20including%20USB-C%2C%20lightning%2C%20and%20micro%20USB%20cables%20alongside%20IoT%20devices%20and%20sensors%2C%20modern%20electronics%20accessories%20for%20manufacturing%20and%20OEM%20integration&width=500&height=300&seq=bmt-usb-iot-1&orientation=landscape',
      icon: 'ri-usb-line',
      color: 'from-purple-600 to-purple-700'
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Our Product Range
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              We Provide The Best
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-800">
                Products You Like
              </span>
            </h2>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our comprehensive range of electronic products is designed to meet the diverse needs 
              of OEMs worldwide, delivering quality, reliability, and innovation in every device.
            </p>
          </div>
        </div>

        {/* Product Showcase */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16 scroll-mt-16 md:scroll-mt-0">
          {/* Product Display */}
          <div className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}>
            <div className="relative">
              <div ref={imageRef}>
                <Image 
                  src={products[activeProduct].image}
                  alt={products[activeProduct].title}
                  width={500}
                  height={300}
                  className="w-full rounded-2xl shadow-2xl transition-all duration-500"
                  unoptimized 
                />
              </div>

              {/* Product Badge */}
              <div className={`absolute top-6 left-6 bg-gradient-to-r ${products[activeProduct].color} text-white px-4 py-2 rounded-full flex items-center`}>
                <i className={`${products[activeProduct].icon} mr-2`}></i>
                <span className="font-medium">Featured Product</span>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {products[activeProduct].title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {products[activeProduct].description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Key Features:</h4>
                <div className="grid grid-cols-2 gap-4">
                  {products[activeProduct].features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Link 
                  href="/products"
                  className={`bg-gradient-to-r ${products[activeProduct].color} hover:shadow-lg text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap`}
                >
                  View Details
                </Link>
                <Link 
                  href="/contact"
                  className="border-2 border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-600 px-6 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Product Navigation */}
        <div className={`transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="grid md:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <div
                key={product.id}
                onClick={() => handleProductClick(index)}
                className={`cursor-pointer p-6 rounded-2xl border-2 transition-all duration-300 ${
                  activeProduct === index
                    ? 'border-orange-500 bg-orange-50 shadow-lg'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                  activeProduct === index
                    ? `bg-gradient-to-r ${product.color} text-white`
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  <i className={`${product.icon} text-xl`}></i>
                </div>
                
                <h4 className={`font-semibold mb-2 ${
                  activeProduct === index ? 'text-orange-600' : 'text-gray-900'
                }`}>
                  {product.title}
                </h4>
                
                <p className="text-sm text-gray-600 line-clamp-2">
                  {product.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className={`bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12 transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Partner with Us?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Discover how our quality electronic products can enhance your OEM offerings. 
              Contact us for custom solutions and bulk orders.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/products"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
              >
                View All Products
              </Link>
              <Link 
                href="/contact"
                className="bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap"
              >
                Request Catalog
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}