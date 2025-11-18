import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

// Type definitions
interface SlideData {
  id: number;
  image: string;
  color: string;
}

interface SliderProps {
  slides?: SlideData[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
}

interface NavigationButtonProps {
  direction: 'prev' | 'next';
  onClick: () => void;
  disabled?: boolean;
}

interface DotsIndicatorProps {
  total: number;
  current: number;
  onDotClick: (index: number) => void;
}

interface PlayPauseButtonProps {
  isPlaying: boolean;
  onToggle: () => void;
}

// Default slides data (only images and colors)
const defaultSlides: SlideData[] = [
  { id: 1, image: 'carasol2.png', color: 'from-blue-500 to-purple-600' },
  { id: 2, image: 'carasol3.png', color: 'from-green-500 to-teal-600' },
  { id: 3, image: 'carasol4.png', color: 'from-orange-500 to-red-600' },
  { id: 4, image: 'carasol5.png', color: 'from-blue-600 to-indigo-700' },
  { id: 5, image: 'carasol6.png', color: 'from-red-500 to-pink-600' },
];

// Navigation Button Component (updated to match stylish design)
const NavigationButton: React.FC<NavigationButtonProps> = ({ direction, onClick, disabled = false }) => {
  const fromColor = direction === 'prev' ? 'from-blue-500 to-purple-600' : 'from-purple-600 to-pink-500';
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;
  
  return (
    <button
      className={`absolute ${direction === 'prev' ? 'left-4' : 'right-4'} top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-gradient-to-r ${fromColor} text-white shadow-xl rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 hover:shadow-2xl ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={`${direction === 'prev' ? 'Previous' : 'Next'} slide`}
    >
      <Icon size={24} />
    </button>
  );
};

// Dots Indicator Component
const DotsIndicator: React.FC<DotsIndicatorProps> = ({ total, current, onDotClick }) => {
  return (
    <div className="dots-container">
      {Array.from({ length: total }, (_, index) => (
        <button
          key={index}
          className={`dot ${index === current ? 'active' : ''}`}
          onClick={() => onDotClick(index)}
          aria-label={`Go to slide ${index + 1}`}
        />
      ))}
    </div>
  );
};

// Play/Pause Button Component
const PlayPauseButton: React.FC<PlayPauseButtonProps> = ({ isPlaying, onToggle }) => {
  const Icon = isPlaying ? Pause : Play;
  
  return (
    <button
      className="play-pause-button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
    >
      <Icon size={20} />
    </button>
  );
};

// Main Slider Component
const ImageSlider: React.FC<SliderProps> = ({
  slides = defaultSlides,
  autoPlay = true,
  autoPlayInterval = 2500,
  showDots = true,
  showArrows = true,
  className = ''
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(autoPlay);
  const [itemsPerSlide, setItemsPerSlide] = useState(4);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const totalItems = slides.length;
  const totalGroups = Math.ceil(totalItems / itemsPerSlide);

  // Responsive items per slide
  const updateItemsPerSlide = useCallback(() => {
    const width = window.innerWidth;
    if (width < 640) {
      setItemsPerSlide(1);
    } else if (width < 768) {
      setItemsPerSlide(2);
    } else if (width < 1024) {
      setItemsPerSlide(3);
    } else {
      setItemsPerSlide(4);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('resize', updateItemsPerSlide);
    updateItemsPerSlide();
    return () => window.removeEventListener('resize', updateItemsPerSlide);
  }, [updateItemsPerSlide]);

  // Auto-slide functionality
  useEffect(() => {
    if (isAutoPlaying && !isHovered) {
      const interval = setInterval(nextSlide, autoPlayInterval);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, isHovered, autoPlayInterval]);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const next = prev + itemsPerSlide;
      return next >= totalItems ? 0 : next;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const prevIndex = prev - itemsPerSlide;
      return prevIndex < 0 ? totalItems - (totalItems % itemsPerSlide || itemsPerSlide) : prevIndex;
    });
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index * itemsPerSlide);
  };

  const getCurrentItems = () => {
    const items = [];
    for (let i = 0; i < itemsPerSlide; i++) {
      const index = (currentIndex + i) % totalItems;
      items.push(slides[index]);
    }
    // Fill remaining slots if needed (though unlikely with modulo)
    while (items.length < itemsPerSlide && items.length < totalItems) {
      items.push(slides[items.length % totalItems]);
    }
    return items;
  };

  // Handle swipe for touch devices
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 100) {
      nextSlide();
    }
    if (touchStart - touchEnd < -100) {
      prevSlide();
    }
  };

  return (
    <div className={`py-8 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30 relative overflow-hidden ${className}`}>
      {/* Background decoration */}
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif text-center mb-6 leading-tight">
  Explore Wide Range Of
  Category At BMT
</h3>

      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-gradient-to-r from-pink-400 to-orange-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Enhanced Slider */}
        <div 
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Navigation Buttons using component */}
          {showArrows && (
            <>
              <NavigationButton
                direction="prev"
                onClick={prevSlide}
                disabled={currentIndex === 0}
              />
              <NavigationButton
                direction="next"
                onClick={nextSlide}
                disabled={currentIndex + itemsPerSlide >= totalItems}
              />
            </>
          )}

          {/* Compact Cards Grid */}
          <div className="overflow-hidden mx-4 sm:mx-8 lg:mx-16">
            <div className={`grid grid-cols-${itemsPerSlide} gap-4`}>
              {getCurrentItems().map((slide, index) => (
                <div
                  key={`${slide.id}-${index}`}
                  className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 aspect-[2/3]"
                  style={{
                    animation: `slideIn 0.6s ease-out ${index * 0.1}s both`
                  }}
                >
                  {/* Animated background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${slide.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                  
                  {/* Full-size image */}
                  <img
                    src={slide.image}
                    alt={`Slide ${slide.id}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = `https://via.placeholder.com/200x300/f3f4f6/9ca3af?text=${slide.id}`;
                    }}
                  />
                  
                  {/* Subtle border effect */}
                  <div className={`absolute inset-0 border-2 border-transparent group-hover:border-${slide.color.split('-')[1]}-500 transition-all duration-500 rounded-2xl`}></div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator and Play/Pause */}
          {showDots && totalItems > itemsPerSlide && (
            <div className="controls flex justify-center mt-4">
              <DotsIndicator
                total={totalGroups}
                current={Math.floor(currentIndex / itemsPerSlide)}
                onDotClick={goToSlide}
              />
              {totalItems > itemsPerSlide && (
                <PlayPauseButton
                  isPlaying={isAutoPlaying}
                  onToggle={() => setIsAutoPlaying(!isAutoPlaying)}
                />
              )}
            </div>
          )}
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

        .dots-container {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.4);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .dot:hover {
          background: rgba(255, 255, 255, 0.6);
          transform: scale(1.3);
        }

        .dot.active {
          background: white;
          transform: scale(1.3);
        }

        .play-pause-button {
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          color: white;
          backdrop-filter: blur(10px);
          margin-left: 1rem;
        }

        .play-pause-button:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .play-pause-button {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 768px) {
          .play-pause-button {
            width: 32px;
            height: 32px;
          }
        }

        @media (max-width: 480px) {
          .play-pause-button {
            width: 28px;
            height: 28px;
            margin-left: 0.5rem;
          }
          .dot {
            width: 8px;
            height: 8px;
          }
        }
      `}</style>
    </div>
  );
};

export default ImageSlider;