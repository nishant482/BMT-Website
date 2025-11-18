'use client';

import { useState, useEffect } from 'react';

export default function Banner() {
  // Array of banner images (scalable for future additions)
  const banners = [
    '/bb1.jpg',
    '/bbbb1.jpeg', 
    '/bbbbb1.jpeg',
    'bbbbbbbb1.jpeg'
  ];

  const [currentBanner, setCurrentBanner] = useState(0);
  const [loadedImages, setLoadedImages] = useState(new Set());
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Preload all images for faster loading
  useEffect(() => {
    const preloadImages = () => {
      banners.forEach((src, index) => {
        const img = new Image();
        img.onload = () => {
          setLoadedImages(prev => new Set([...prev, index]));
        };
        img.onerror = () => {
          console.error(`Failed to preload image: ${src}`);
        };
        img.src = src;
      });
    };

    preloadImages();
  }, [banners]);

  // Automatic slideshow effect with smooth transition
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentBanner((prev) => (prev + 1) % banners.length);
        setIsTransitioning(false);
      }, 150); // Quick transition
    }, 5000); // Change image every 5 seconds
    
    return () => clearInterval(interval);
  }, [banners.length]);

  // Manual navigation handlers with optimized transitions
  const goToPrevious = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
        setIsTransitioning(false);
      }, 150);
    }
  };

  const goToNext = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentBanner((prev) => (prev + 1) % banners.length);
        setIsTransitioning(false);
      }, 150);
    }
  };

  // Handle direct dot navigation
  const goToSlide = (index) => {
    if (!isTransitioning && index !== currentBanner) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentBanner(index);
        setIsTransitioning(false);
      }, 150);
    }
  };

  return (
    <section className="relative w-full h-[30vh] sm:h-[40vh] md:h-[50vh] lg:h-[60vh] xl:h-[70vh] overflow-hidden mx-2.5 rounded-lg shadow-lg">
      {/* Banner Image Container */}
      <div className="absolute inset-0 w-full h-full bg-gray-200">
        {/* Show loading only for first image */}
        {!loadedImages.has(currentBanner) && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-600"></div>
          </div>
        )}
        
        {/* Main Banner Image - Optimized for speed */}
       <img
  src={banners[currentBanner]}
  alt={`Banner ${currentBanner + 1}`}
  className={`w-full h-full object-contain transition-opacity duration-500 ease-in-out bg-black ${
    loadedImages.has(currentBanner) ? 'opacity-100' : 'opacity-0'
  }`}
  loading="eager"
  decoding="async"
  fetchPriority="high"
/>

        
        {/* Optional overlay for better contrast */}
        <div className="absolute inset-0 bg-black/15 pointer-events-none"></div>
      </div>

      {/* Navigation Arrows - Left */}
      <div className="absolute inset-y-0 left-2 sm:left-3 md:left-4 flex items-center z-30">
        <button
          onClick={goToPrevious}
          className="bg-black/60 hover:bg-black/80 text-white p-2 sm:p-2.5 md:p-3 rounded-full transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
          aria-label="Previous Banner"
          type="button"
        >
          <svg 
            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>
      
      {/* Navigation Arrows - Right */}
      <div className="absolute inset-y-0 right-2 sm:right-3 md:right-4 flex items-center z-30">
        <button
          onClick={goToNext}
          className="bg-black/60 hover:bg-black/80 text-white p-2 sm:p-2.5 md:p-3 rounded-full transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
          aria-label="Next Banner"
          type="button"
        >
          <svg 
            className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Dots Navigation */}
      <div className="absolute bottom-3 sm:bottom-4 md:bottom-5 left-0 right-0 flex justify-center gap-1.5 sm:gap-2 md:gap-2.5 z-30">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 rounded-full transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-white/50 ${
              currentBanner === index 
                ? 'bg-white scale-125 shadow-lg' 
                : 'bg-white/60 hover:bg-white/90 hover:scale-110'
            }`}
            aria-label={`Go to banner ${index + 1}`}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}