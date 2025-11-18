'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutSection() {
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
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <div className="inline-block bg-indigo-900 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              About BMT Industries
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Leading Electronics
              <span className="block text-transparent bg-clip-text bg-indigo-900 mt-1 sm:mt-2">
                Manufacturing Excellence
              </span>
            </h2>
            <div className="space-y-4 sm:space-y-6 text-gray-600">
              <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                BMT is specialized in electronic product manufacturing, supplying Mobile chargers, Car Chargers, Power Bank, USB cables, Other IOT and Electronic products to leading OEMs and distributors across the world.
              </p>
              <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                BMT has complete in-House Manufacturing Facility equipped with Modern Plant & Machinery such as Plastic Moulding Machines, SMT Machines, Automatic Wave Soldering Machines, Assembling lines, Wire Extrusion Machines, USB Cable Moulding Machines and Testing Instruments for R&D and Production Testing.
              </p>
            </div>
            <div className="mt-6 sm:mt-8">
              <Link
                href="/about"
                className="inline-block bg-indigo-900 text-white px-6 py-3 sm:px-8 sm:py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
              >
                Learn More About Us
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
            }`}
          >
            <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto"> 
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/WhatsApp Image 2025-08-24 at 10.33.55 AM (1).jpeg"
                  alt="BMT Electronics Manufacturing Facility"
                  className="rounded-xl sm:rounded-2xl shadow-2xl object-cover"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, (max-width: 1024px) 50vw, 45vw"
                />
              </div>

              {/* Floating Elements - Hidden on very small screens */}
              <div className="hidden sm:block absolute -top-4 -right-4 md:-top-6 md:-right-6 bg-white rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 shadow-xl border animate-pulse">
                <div className="flex items-center">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-green-100 rounded-full flex items-center justify-center mr-2 sm:mr-3 md:mr-4">
                    <i className="ri-check-line text-green-600 text-sm sm:text-lg md:text-xl"></i>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm sm:text-base md:text-lg">99.9%</div>
                    <div className="text-xs sm:text-sm text-gray-600">Quality Rate</div>
                  </div>
                </div>
              </div>
              
              <div className="hidden sm:block absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-indigo-900 rounded-xl md:rounded-2xl p-3 sm:p-4 md:p-6 text-white shadow-xl">
                <div className="text-lg sm:text-xl md:text-2xl font-bold mb-1">14+ Years</div>
                <div className="text-xs sm:text-sm opacity-90">Manufacturing Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}