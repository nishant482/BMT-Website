'use client';

import Image from "next/image";
import CustomersSection from "../../components/CustomersSection";

export default function AssuredCustomer() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Customer Assurance
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Your Trust is Our
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-800">
                Greatest Achievement
              </span>
            </h2>

            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed">
                At BMT, customer satisfaction isn't just a goal—it's our promise. 
                With 14+ years of manufacturing excellence, we ensure every product 
                meets the highest quality standards before reaching your hands.
              </p>

              <p className="text-lg leading-relaxed">
                Our comprehensive quality assurance process includes rigorous 
                testing at every stage of production. From raw material inspection 
                to final product validation, we maintain zero-compromise on quality 
                that has earned us the trust of leading OEMs worldwide.
              </p>

              <p className="text-lg leading-relaxed">
                With our state-of-the-art R&D facility and expert quality team 
                monitoring every aspect of production, we guarantee products that 
                not only meet but exceed international quality benchmarks.
              </p>
            </div>

            {/* Key Assurance Features */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-shield-check-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">Quality Guarantee</div>
                  <div className="text-sm text-gray-600">100% Tested Products</div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-800 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-customer-service-2-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">24/7 Support</div>
                  <div className="text-sm text-gray-600">Always Here for You</div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-time-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">On-Time Delivery</div>
                  <div className="text-sm text-gray-600">Reliable & Punctual</div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-refresh-line text-white text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">Easy Returns</div>
                  <div className="text-sm text-gray-600">Hassle-Free Process</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-[450px]">
            <Image
              src="/WhatsApp Image 2025-08-24 at 10.33.55 AM.jpeg"
              alt="BMT Assured Customer Service"
              className="rounded-2xl shadow-2xl object-cover"
              fill
              priority
            />

            {/* Floating Achievement Cards */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-xl">
              <div className="text-2xl font-bold mb-1">99.8%</div>
              <div className="text-sm opacity-90">Satisfaction Rate</div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                  <i className="ri-star-fill text-orange-500 text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">5000+</div>
                  <div className="text-sm text-gray-600">
                    Happy Customers Worldwide
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Trusted Customers */}
       < CustomersSection />

        {/* Trust Badges */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <i className="ri-award-line text-blue-800 text-2xl"></i>
              </div>
              <div className="font-bold text-gray-900 mb-2">ISO Certified</div>
              <div className="text-sm text-gray-600">International Quality Standards</div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <i className="ri-secure-payment-line text-green-600 text-2xl"></i>
              </div>
              <div className="font-bold text-gray-900 mb-2">Secure Transactions</div>
              <div className="text-sm text-gray-600">Safe & Protected Payments</div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                <i className="ri-truck-line text-orange-600 text-2xl"></i>
              </div>
              <div className="font-bold text-gray-900 mb-2">Fast Shipping</div>
              <div className="text-sm text-gray-600">Quick & Reliable Delivery</div>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <i className="ri-headphone-line text-purple-600 text-2xl"></i>
              </div>
              <div className="font-bold text-gray-900 mb-2">Expert Support</div>
              <div className="text-sm text-gray-600">Technical Assistance Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}