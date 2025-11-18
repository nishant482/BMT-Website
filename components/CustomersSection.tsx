import React, { useState, useEffect } from "react";

const CustomersSection = () => {
  const customers = [
    { name: "Portronics", image: "/portronics-img.jpg", category: "Consumer Electronics", color: "from-blue-500 to-purple-600" },
    { name: "Zebronics", image: "/zz.jpg", category: "Audio & IT Peripherals", color: "from-green-500 to-teal-600" },
    { name: "Amazon Basics", image: "/aaa.jpg", category: "E-commerce Giant", color: "from-orange-500 to-red-600" },
    { name: "Flipkart", image: "/flipcart.png", category: "E-commerce Platform", color: "from-blue-600 to-indigo-700" },
    { name: "Havells", image: "/havels.png", category: "Electrical Equipment", color: "from-red-500 to-pink-600" },
    { name: "Honor", image: "/honor.png", category: "Smartphone Brand", color: "from-cyan-500 to-blue-600" },
    { name: "Toreto", image: "/toreto.png", category: "Mobile Accessories", color: "from-purple-500 to-indigo-600" },
    { name: "Ambrane", image: "/ambrance.png", category: "Power Solutions", color: "from-emerald-500 to-green-600" },
    { name: "Lapcare", image: "/lapcare.jpg", category: "IT Accessories", color: "from-yellow-500 to-orange-600" },
    { name: "Beetel", image: "/beetel.jpg", category: "Telecommunication", color: "from-pink-500 to-rose-600" },
    { name: "Noise", image: "/noice.jpg", category: "Smart Devices", color: "from-violet-500 to-purple-600" },
    { name: "Honeywell", image: "/honeywell.png", category: "Automation Solutions", color: "from-teal-500 to-cyan-600" },
    { name: "Techno", image: "/techno.png", category: "Smartphone Brand", color: "from-indigo-500 to-blue-600" },
    { name: "Playgo", image: "/play.png", category: "Audio Electronics", color: "from-rose-500 to-pink-600" },
    { name: "Lava", image: "/lava.jpg", category: "Mobile Technology", color: "from-amber-500 to-orange-600" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const itemsPerSlide = 6;
  const totalItems = customers.length;

  // Auto-slide functionality
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        nextSlide();
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [isHovered]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const getCurrentItems = () => {
    let items = [];
    for (let i = 0; i < itemsPerSlide; i++) {
      items.push(customers[(currentIndex + i) % totalItems]);
    }
    return items;
  };

  return (
    <div className="py-8 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-pink-400 to-orange-500 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-900 text-white shadow-lg hover:shadow-xl transition-all duration-300">
           
            <span className="font-bold text-sm tracking-wide ">Our Premium Clients</span>
           
          </div>
        </div>

        {/* Enhanced Slider */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Stylish Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-xl rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-2xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-xl rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-2xl"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Compact Cards Grid */}
          <div className="overflow-hidden mx-16">
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {getCurrentItems().map((customer, index) => (
                <div
                  key={`${customer.name}-${index}`}
                  className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-white/50 hover:bg-white transition-all duration-500 hover:scale-105 hover:-translate-y-2 cursor-pointer overflow-hidden"
                  style={{
                    animation: `slideIn 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  {/* Animated background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${customer.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
                  
                  {/* Logo container */}
                  <div className="relative z-10 h-12 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <img
                      src={customer.image}
                      alt={customer.name}
                      className="max-h-full max-w-full object-contain filter group-hover:brightness-110 transition-all duration-300"
                      onError={(e) => {
                        e.currentTarget.src = `https://via.placeholder.com/80x40/f3f4f6/9ca3af?text=${customer.name.charAt(0)}`;
                      }}
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10 text-center">
                    <h3 className="font-bold text-gray-900 text-xs mb-1 group-hover:text-gray-800 transition-colors duration-300">
                      {customer.name}
                    </h3>
                    <p className="text-xs text-gray-500 leading-tight group-hover:text-gray-600 transition-colors duration-300">
                      {customer.category && customer.category.trim() !== ""
                        ? customer.category
                        : "Technology Solutions"}
                    </p>
                  </div>

                  {/* Hover border effect */}
                  <div className={`absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r ${customer.color} group-hover:w-full transition-all duration-500 rounded-full`}></div>
                  
                  {/* Corner decoration */}
                  <div className="absolute top-2 right-2 w-0 h-0 border-l-8 border-b-8 border-l-transparent border-b-transparent group-hover:border-b-gray-200/50 transition-all duration-300"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress indicator */}
         
        </div>

       
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default CustomersSection;