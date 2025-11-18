'use client';

import { useState, useEffect, useRef } from 'react';

export default function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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
      icon: '⚙️',
      title: 'Advanced Manufacturing',
      description: 'State-of-the-art production lines with automated assembly systems for mobile chargers, power banks, and USB cables.',
      delay: 0
    },
    {
      icon: '🔬',
      title: 'Quality Control Lab',
      description: 'Comprehensive testing facilities with advanced equipment ensuring every product meets international quality standards.',
      delay: 100
    },
    {
      icon: '🚚',
      title: 'Global Delivery Network',
      description: 'Efficient logistics and supply chain management delivering products to OEMs worldwide with reliable timelines.',
      delay: 200
    },
    {
      icon: '🛡️',
      title: 'Certified Operations',
      description: 'ISO certified manufacturing processes with stringent quality management systems and environmental compliance.',
      delay: 300
    }
  ];

  const stats = [
    { value: '1200+', label: 'Expert Professionals' },
    { value: '99.9%', label: 'Quality Assurance' },
    { value: '14+', label: 'Years of Excellence' },
    { value: '24/7', label: 'Customer Support' }
  ];

  return (
    <section ref={sectionRef} className="py-12 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6">
        
        {/* Classic Header */}
        <div className="text-center mb-20">
          <div className={`transform transition-all duration-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="inline-block border-2 border-slate-800 px-6 py-2 mb-8">
              <span className="text-slate-800 font-semibold tracking-widest text-sm uppercase">
                World-Class Infrastructure
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-serif text-slate-900 mb-6 leading-tight">
              Manufacturing
              <span className="block text-slate-700 italic">Excellence</span>
            </h2>
            
            <div className="w-24 h-px bg-slate-800 mx-auto mb-8"></div>
            
            <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-light">
              Built with precision and dedication, our world-class infrastructure ensures 
              superior quality electronics manufacturing and reliable global delivery capabilities.
            </p>
          </div>
        </div>

        {/* Classic Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {infrastructureFeatures.map((feature, index) => (
            <div 
              key={index}
              className={`group transform transition-all duration-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              style={{ transitionDelay: `${feature.delay}ms` }}
            >
              <div className="bg-white border-2 border-slate-200 hover:border-slate-400 hover:shadow-xl transition-all duration-300 p-8 h-full group">
                
                {/* Classic Icon */}
              
                
                <h3 className="text-2xl font-serif text-slate-900 mb-4 group-hover:text-slate-700 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed text-base mb-6">
                  {feature.description}
                </p>

                {/* Classic underline */}
                <div className="w-12 h-px bg-slate-800 group-hover:w-24 transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Classic Stats Section */}
        <div className={`bg-slate-900 text-white py-16 px-12 transform transition-all duration-800 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          
          {/* Decorative border */}
          <div className="border-t-4 border-b-4 border-white py-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index} className="group">
                  <div className="text-5xl md:text-6xl font-serif text-white mb-4 group-hover:text-slate-300 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-slate-300 text-lg font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                  <div className="w-16 h-px bg-white mx-auto mt-4 group-hover:w-24 transition-all duration-500"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

     

        {/* Classic decorative elements */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center gap-4">
            <div className="w-8 h-px bg-slate-400"></div>
            <div className="w-2 h-2 bg-slate-400 rotate-45"></div>
            <div className="w-8 h-px bg-slate-400"></div>
          </div>
        </div>
      </div>
    </section>
  );
}