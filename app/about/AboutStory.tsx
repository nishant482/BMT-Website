'use client';

import Image from "next/image";

export default function AboutStory() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-indigo-900 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              Our Story
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              From Vision to
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-800">
                Global Leadership
              </span>
            </h2>

            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed">
                BMT is specialized in electronic product manufacturing,
                supplying Mobile chargers, Car Chargers, Power Bank, USB cables,
                Other IOT and Electronic products to leading OEMs and distributors across the world.
              </p>

              <p className="text-lg leading-relaxed">
                BMT has complete in-House Manufacturing Facility equipped with
                Modern Plant & Machinery such as Plastic Moulding Machines, SMT
                Machines, Automatic Wave Soldering Machines, Assembling lines,
                Wire Extrusion Machines, USB Cable Moulding Machines and Testing
                Instruments for R&D and Production Testing.
              </p>

              <p className="text-lg leading-relaxed">
                BMT Core Strength is an Electronics Expert R&D and Quality Team
                for Guiding and monitoring 700 employees who manufactures 1 lakh
                Products per day.
              </p>
            </div>

            {/* Key Achievements */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-trophy-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">Industry Leader</div>
                  <div className="text-sm text-gray-600">14+ Years Excellence</div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-800 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-global-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">Global Reach</div>
                  <div className="text-sm text-gray-600">Worldwide Distribution</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[450px]">
            <Image
              src="/WhatsApp Image 2025-08-24 at 10.33.55 AM.jpeg"
              alt="BMT Company Growth Story"
              className="rounded-2xl shadow-2xl object-cover"
              fill
              priority
            />

            {/* Floating Achievement Cards */}
            <div className="absolute -top-6 -right-6 bg-indigo-900 rounded-2xl p-6 text-white shadow-xl">
              <div className="text-2xl font-bold mb-1 ">14+ Years</div>
              <div className="text-sm opacity-90">Manufacturing</div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <i className="ri-handshake-line text-blue-800 text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">1200+</div>
                  <div className="text-sm text-gray-600">
                    Colleagues & counting more daily
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
