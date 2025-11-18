import React from 'react';

interface FacilityCardProps {
  imageUrl: string;
  alt: string;
}

const FacilityCard: React.FC<FacilityCardProps> = ({ imageUrl, alt }) => {
  return (
    <div className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <img 
        src={imageUrl} 
        alt={alt}
        className="w-full h-64 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
    </div>
  );
};

const InfrastructurePage: React.FC = () => {
  const facilities = [
    {
      imageUrl: "WhatsApp Image 2025-08-24 at 10.33.55 AM (1).jpeg",
      alt: "Advanced Manufacturing Facility"
    },
    {
      imageUrl: "WhatsApp Image 2025-08-24 at 10.33.55 AM.jpeg",
      alt: "Quality Control Laboratory"
    },
    {
      imageUrl: "WhatsApp Image 2025-08-24 at 10.33.55 AM (1).jpeg",
      alt: "Automated Production Line"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Label */}
          <div className="mb-8">
            <span className="inline-block text-red-500 text-sm font-semibold tracking-wider uppercase">
              Our Infrastructure
            </span>
          </div>
          
          {/* Main Heading */}
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              World-Class Facilities Driving{' '}
              <span className="block">Innovation and Quality</span>
            </h1>
          </div>
        </div>
      </div>

      {/* Facilities Grid Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <FacilityCard
                key={index}
                imageUrl={facility.imageUrl}
                alt={facility.alt}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Optional Description Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-600 leading-relaxed">
            Our state-of-the-art facilities are equipped with cutting-edge technology and 
            operated by skilled professionals who ensure the highest standards of quality 
            and innovation in every aspect of our operations. From advanced manufacturing 
            capabilities to rigorous quality control processes, our infrastructure forms 
            the backbone of our commitment to excellence.
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-red-500 hover:bg-red-600 text-white p-3 rounded-full shadow-lg transition-colors duration-300"
        aria-label="Scroll to top"
      >
        <svg 
          className="w-6 h-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M5 10l7-7m0 0l7 7m-7-7v18" 
          />
        </svg>
      </button>
    </div>
  );
};

export default InfrastructurePage;