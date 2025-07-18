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
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
            }`}
          >
            <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              About BMT Industries
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Leading Electronics
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-800 to-orange-600">
                Manufacturing Excellence
              </span>
            </h2>
            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed">
                BMT – Electrinno Topology Industries is specialized in electronic product manufacturing, supplying Mobile chargers, Car Chargers, Power Bank, USB cables, Other IOT and Electronic products to leading OEMs and distributors across the world.
              </p>
              <p className="text-lg leading-relaxed">
                BMT has complete in-House Manufacturing Facility equipped with Modern Plant & Machinery such as Plastic Moulding Machines, SMT Machines, Automatic Wave Soldering Machines, Assembling lines, Wire Extrusion Machines, USB Cable Moulding Machines and Testing Instruments for R&D and Production Testing.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/about"
                className="bg-gradient-to-r from-blue-800 to-blue-900 hover:from-blue-900 hover:to-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap"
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
            <div className="relative">
              <Image
                src="/WhatsApp Image 2025-07-16 at 11.26.40 AM.jpeg"
                alt="BMT Electronics Manufacturing Facility"
                className="w-full rounded-2xl shadow-2xl"
                width={700} // set appropriate width
                height={500} // set appropriate height
                layout="responsive"
                objectFit="cover"
              />

              {/* Floating Elements */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border animate-pulse">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <i className="ri-check-line text-green-600 text-xl"></i>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">99.9%</div>
                    <div className="text-sm text-gray-600">Quality Rate</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl">
                <div className="text-2xl font-bold mb-1">14+ Years</div>
                <div className="text-sm opacity-90">Manufacturing Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
