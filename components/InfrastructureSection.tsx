
'use client';

import { useState, useEffect, useRef } from 'react';

export default function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  const infrastructureFeatures = [
    {
      icon: 'ri-settings-line',
      title: 'Advanced Manufacturing',
      description: 'State-of-the-art production lines with automated assembly systems for mobile chargers, power banks, and USB cables.',
      color: 'bg-blue-800',
      delay: 0
    },
    {
      icon: 'ri-microscope-line',
      title: 'Quality Control Lab',
      description: 'Comprehensive testing facilities with advanced equipment ensuring every product meets international quality standards.',
      color: 'bg-green-600',
      delay: 100
    },
    {
      icon: 'ri-truck-line',
      title: 'Global Delivery Network',
      description: 'Efficient logistics and supply chain management delivering products to OEMs worldwide with reliable timelines.',
      color: 'bg-orange-600',
      delay: 200
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Certified Operations',
      description: 'ISO certified manufacturing processes with stringent quality management systems and environmental compliance.',
      color: 'bg-purple-600',
      delay: 300
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-orange-400/30">
              World-Class Infrastructure
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Manufacturing
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-300">
                Excellence Infrastructure
              </span>
            </h2>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Built with cutting-edge technology and industry best practices, our world-class 
              infrastructure ensures superior quality electronics manufacturing and global delivery capabilities.
            </p>
          </div>
        </div>

        {/* Infrastructure Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {infrastructureFeatures.map((feature, index) => (
            <div 
              key={index}
              className={`group transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${feature.delay}ms` }}
            >
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 h-full">
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`${feature.icon} text-white text-2xl`}></i>
                </div>
                
                <h3 className="text-xl font-bold mb-4 text-white group-hover:text-orange-400 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Infrastructure Stats */}
        <div className={`bg-gradient-to-r from-orange-600/20 to-blue-600/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10 transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-orange-400 mb-2 group-hover:scale-110 transition-transform">1200+</div>
              <div className="text-gray-300">Colleagues & counting more daily</div>
            </div>
            
            <div className="group">
              <div className="text-4xl font-bold text-blue-300 mb-2 group-hover:scale-110 transition-transform">99.9%</div>
              <div className="text-gray-300">Quality Rate</div>
            </div>
            
            <div className="group">
              <div className="text-4xl font-bold text-green-400 mb-2 group-hover:scale-110 transition-transform">14+</div>
              <div className="text-gray-300">Manufacturing Years</div>
            </div>
            
            <div className="group">
              <div className="text-4xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform">24/7</div>
              <div className="text-gray-300">Quality Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
