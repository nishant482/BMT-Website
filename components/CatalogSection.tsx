'use client';

import { useState, useEffect, useRef } from 'react';

interface Catalog {
  id: number;
  title: string;
  category: string;
  description: string;
  pages: string;
  size: string;
  pdfUrl: string;
  featured: boolean;
  year: string;
  icon: string;
  bgColor: string;
  textColor: string;
  buttonColor: string;
}

export default function CatalogSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeCatalog, setActiveCatalog] = useState<Catalog | null>(null);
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

  const catalogCategories = [
    { name: 'Mobile Chargers', icon: '/M5.png', items: '24 pages', link: '/catalogues' },
    { name: 'Car Chargers', icon: '/C1.png', items: '16 pages', link: '/catalogues' },
    { name: 'Speakers', icon: '/s1.png', items: '32 pages', link: '/catalogues' },
    { name: 'Soundbars', icon: '/sb1.jpg', items: '18 pages', link: '/catalogues' },
    { name: 'IOT', icon: '/iot1.png', items: '12 pages', link: '/catalogues' },
    { name: 'TWS', icon: '/T1.png', items: '15 pages', link: '/catalogues' },
  ];

  const featuredCatalogs: Catalog[] = [
    {
      id: 1,
      category: 'Mobile Accessories',
      title: 'Mobile Chargers Collection',
      description: 'Complete range of mobile chargers with fast charging technology',
      pages: '24 pages',
      size: '2.5 MB',
      pdfUrl: '/BMT Charger Catalouge- 2025.pdf',
      featured: true,
      year: '2024',
      icon: '/M5-removebg-preview.png',
      bgColor: 'bg-gradient-to-br from-orange-100 to-orange-50',
      textColor: 'text-orange-900',
      buttonColor: 'bg-orange-600 hover:bg-orange-700'
    },
    {
      id: 2,
      category: 'Automotive',
      title: 'Car Accessories Catalog',
      description: 'Premium car chargers and automotive accessories',
      pages: '16 pages',
      size: '1.8 MB',
      pdfUrl: '/BMT Car Charger Power Bank Catalogue.pdf',
      featured: false,
      year: '2024',
      icon: '/C1.png',
      bgColor: 'bg-gradient-to-br from-pink-100 to-rose-50',
      textColor: 'text-pink-900',
      buttonColor: 'bg-pink-600 hover:bg-pink-700'
    },
    {
      id: 3,
      category: 'Soundbar',
      title: 'BMT Soundbar Catalog',
      description: 'Premium audio solutions featuring our complete range of soundbars and home audio systems.',
      pages: '20 pages',
      size: '3.2 MB',
      pdfUrl: '/BMT soundbar catalog.pdf',
      featured: true,
      year: '2024',
      icon: '/sb1.jpg',
      bgColor: 'bg-gradient-to-br from-blue-100 to-indigo-50',
      textColor: 'text-blue-900',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 4,
      category: 'BMT Speaker Catalog',
      title: 'Speaker',
      description: 'Portable and wireless speakers designed for superior sound quality and modern aesthetics.',
      pages: '32 pages',
      size: '4.1 MB',
      pdfUrl: '/BMT Speaker Catalouge.pdf',
      featured: false,
      year: '2024',
      icon: '/s1.png',
      bgColor: 'bg-gradient-to-br from-gray-100 to-gray-50',
      textColor: 'text-gray-900',
      buttonColor: 'bg-gray-800 hover:bg-gray-900'
    },
    {
      id: 5,
      category: 'TWS',
      title: 'BMT TWS Earbuds Catalog',
      description: 'Durable USB cables and connectivity solutions',
      pages: '12 pages',
      size: '1.4 MB',
      pdfUrl: '/BMT Tws catalouge.pdf',
      featured: false,
      year: '2024',
      icon: '/T1.png',
      bgColor: 'bg-gradient-to-br from-teal-100 to-cyan-50',
      textColor: 'text-teal-900',
      buttonColor: 'bg-teal-600 hover:bg-teal-700'
    },
    {
      id: 6,
      category: 'IOT',
      title: 'BMT IOT Catalog',
      description: 'True Wireless Stereo earbuds collection with advanced features and premium sound quality.',
      pages: '84 pages',
      size: '8.7 MB',
      pdfUrl: '/BMT Catalog 25 IoT.pdf',
      featured: true,
      year: '2024',
      icon: '/iot1.png',
      bgColor: 'bg-gradient-to-br from-purple-100 to-violet-50',
      textColor: 'text-purple-900',
      buttonColor: 'bg-purple-600 hover:bg-purple-700'
    }
  ];

  const downloadPDF = (pdfUrl: string, title: string) => {
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `${title}.pdf`;
    link.click();
  };

  return (
    <section ref={sectionRef} className="bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className={`transform transition-all duration-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Catalogs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our complete range of product catalogs and brochures
            </p>
          </div>
        </div>

        {/* Catalog Categories */}
      

        {/* Featured Catalogs Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 mb-12 gap-6 transform transition-all duration-800 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          {featuredCatalogs.map((catalog, index) => (
            <div 
              key={catalog.id}
              className={`${catalog.bgColor} rounded-3xl p-8 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300`}
              onClick={() => setActiveCatalog(catalog)}
              style={{
                backgroundImage: `url(${catalog.icon})`,
                backgroundSize: 'contain', // Reduced size
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            >
              {/* Semi-transparent overlay with higher opacity */}
              <div className="absolute inset-0 bg-white/80 group-hover:bg-white/70 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <p className={`text-sm font-semibold ${catalog.textColor} opacity-90 mb-2 text-shadow-sm`}>
                  {catalog.category}
                </p>
                <h3 className={`text-2xl font-extrabold ${catalog.textColor} mb-2 leading-tight text-shadow-md`}>
                  {catalog.title}
                </h3>
                <h4 className={`text-xl ${catalog.textColor} mb-4 text-shadow-sm`}>
                  {catalog.description}
                </h4>
                <p className={`text-lg font-semibold ${catalog.textColor} mb-6 text-shadow-sm`}>
                  {catalog.pages} • {catalog.size}
                </p>
                <button className={`${catalog.buttonColor} text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg`}>
                  View Catalog
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {activeCatalog && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <div className="bg-white rounded-3xl max-w-5xl w-full h-[85vh] flex flex-col shadow-2xl">
              {/* Modal Header */}
              <div className={`flex items-center justify-between p-6 border-b border-gray-200 ${activeCatalog.bgColor}`}>
                <div className="flex items-center gap-4">
                  <img src={activeCatalog.icon} alt={activeCatalog.title} className="w-8 h-8 object-contain" />
                  <div>
                    <h3 className={`text-xl font-bold ${activeCatalog.textColor}`}>{activeCatalog.title}</h3>
                    <p className={`text-sm ${activeCatalog.textColor} opacity-70 flex items-center gap-4 mt-1`}>
                      <span>📄 {activeCatalog.pages}</span>
                      <span>💾 {activeCatalog.size}</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveCatalog(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white/50 rounded-xl transition-all duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 p-6 overflow-hidden">
                <div className="w-full h-full bg-gray-50 rounded-2xl shadow-inner flex items-center justify-center">
                  <iframe
                    src={`${activeCatalog.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    className="w-full h-full rounded-2xl border-0"
                    title={activeCatalog.title}
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t border-gray-200 flex justify-end gap-3 bg-gray-50/50">
                <button
                  onClick={() => setActiveCatalog(null)}
                  className="px-6 py-3 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl font-semibold transition-all duration-200"
                >
                  Close
                </button>
                <button
                  onClick={() => downloadPDF(activeCatalog.pdfUrl, activeCatalog.title)}
                  className={`px-6 py-3 ${activeCatalog.buttonColor} text-white rounded-xl font-bold transition-all duration-300 shadow-lg flex items-center gap-2 hover:scale-105`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}