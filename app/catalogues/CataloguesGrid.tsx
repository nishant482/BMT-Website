'use client';

import { useCallback, useState, useEffect } from 'react';

interface Catalogue {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  pages: string;
  size: string;
  category: string;
  downloadUrl: string;
  icon: string;
}

export default function CataloguesGrid() {
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const catalogues: Catalogue[] = [
    {
      id: 2,
      title: 'BMT Car Charger & Power Bank Catalog',
      description: 'Specialized catalog featuring our premium car charging solutions and portable power bank range.',
      thumbnail: '/BMT Car Charger Power Bank Catalogue.pdf',
      pages: '24 pages',
      size: '4.8 MB',
      category: 'Car Chargers',
      downloadUrl: '/BMT Car Charger Power Bank Catalogue.pdf',
      icon: '/carr.png'
    },
    {
      id: 3,
      title: 'BMT Charger Catalog 2025',
      description: 'Comprehensive collection of wall chargers, wireless chargers, and fast charging solutions.',
      thumbnail: '/BMT Charger Catalouge- 2025.pdf',
      pages: '28 pages',
      size: '5.0 MB',
      category: 'Chargers',
      downloadUrl: '/BMT Charger Catalouge- 2025.pdf',
      icon: '/mobilech.png'
    },
    {
      id: 4,
      title: 'BMT Soundbar Catalog',
      description: 'Premium audio solutions featuring our complete range of soundbars and home audio systems.',
      thumbnail: '/BMT soundbar catalog.pdf',
      pages: '20 pages',
      size: '3.9 MB',
      category: 'Soundbar',
      downloadUrl: '/BMT soundbar catalog.pdf',
      icon: '/sb1.jpg'
    },
    {
      id: 5,
      title: 'BMT Speaker Catalog',
      description: 'Portable and wireless speakers designed for superior sound quality and modern aesthetics.',
      thumbnail: '/BMT Speaker Catalouge.pdf',
      pages: '18 pages',
      size: '3.5 MB',
      category: 'Speaker',
      downloadUrl: '/BMT Speaker Catalouge.pdf',
      icon: '/s1.png'
    },
    {
      id: 6,
      title: 'BMT TWS Earbuds Catalog',
      description: 'True Wireless Stereo earbuds collection with advanced features and premium sound quality.',
      thumbnail: '/BMT Tws catalouge.pdf',
      pages: '16 pages',
      size: '3.2 MB',
      category: 'Tws',
      downloadUrl: '/BMT Tws catalouge.pdf',
      icon: '/T1.png'
    },
     {
      id: 7,
      title: 'BMT Extension Boards Catalog',
      description: 'True Wireless Stereo earbuds collection with advanced features and premium sound quality.',
      thumbnail: '/BMT Extension Boards Catalouge (1).pdf',
      pages: '6 pages',
      size: '3.2 MB',
      category: 'Extension Boards',
      downloadUrl: '/BMT Extension Boards Catalouge (1).pdf',
      icon: '/extension.png'
    },

      {
      id: 7,
      title: 'BMT IOT Catalog',
      description: 'True Wireless Stereo earbuds collection with advanced features and premium sound quality.',
      thumbnail: '/BMT Catalog 25 IoT.pdf',
      pages: '6 pages',
      size: '3.2 MB',
      category: 'IOT',
      downloadUrl: '/BMT Catalog 25 IoT.pdf',
      icon: '/iot.png'
    }
  ];

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent.toLowerCase();
      const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
      const isSmallScreen = window.innerWidth < 768;
      setIsMobile(isMobileDevice || isSmallScreen);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleDownload = useCallback(async (url: string, filename: string): Promise<void> => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error('File not found');
      const blob = await response.blob();
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download the PDF. Please ensure the file exists in the public folder.');
    }
  }, []);

  const openPdfInNewTab = useCallback((url: string): void => {
    try {
      // Open PDF in new tab/window
      const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
      
      // Fallback for popup blockers
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        // If popup was blocked, try alternative method
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error('Failed to open PDF:', error);
      alert('Unable to open PDF. Please try downloading instead.');
    }
  }, []);

  if (loadError) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center bg-gray-50 px-4">
        <div className="text-center max-w-md">
          <div className="text-4xl mb-4">⚠️</div>
          <p className="text-sm sm:text-base text-red-600 mb-4">{loadError}</p>
          <button
            onClick={() => {
              setLoadError(null);
              window.location.reload();
            }}
            className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-block bg-indigo-900 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6">
             Our Catalogs
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
            Product Catalogs
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto leading-relaxed px-4 sm:px-0">
            View our comprehensive product catalogs online or download them to explore our complete range of electronics solutions.
          </p>
        </div>

        {/* Catalogues Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {catalogues.map((catalogue) => (
            <div
              key={catalogue.id}
              className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200 group"
            >
              {/* PDF Preview */}
              <div 
                className="relative h-48 sm:h-52 md:h-56 bg-gradient-to-br from-gray-100 to-gray-200 cursor-pointer" 
                onClick={() => openPdfInNewTab(catalogue.thumbnail)}
              >
                {/* Image-based preview for mobile and desktop */}
                <div className="w-full h-full relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  {/* Product Image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <img
                      src={catalogue.icon}
                      alt={catalogue.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        // Fallback to gradient design if image fails to load
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const fallback = target.parentElement?.querySelector('.fallback-design');
                        if (fallback) {
                          (fallback as HTMLElement).style.display = 'flex';
                        }
                      }}
                    />
                    {/* Fallback design (hidden by default, shown if image fails) */}
                    <div className="fallback-design absolute inset-0 bg-gradient-to-br from-blue-50 to-orange-50 items-center justify-center hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-orange-500/10"></div>
                      <div className="absolute top-4 left-4 right-4 bottom-4 border-2 border-dashed border-gray-300 rounded-lg opacity-50"></div>
                      <div className="text-center p-4 relative z-10">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full flex items-center justify-center mb-3 mx-auto transform group-hover:scale-110 transition-transform duration-300">
                          <span className="text-white font-bold text-lg sm:text-xl">BMT</span>
                        </div>
                        <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-orange-500 rounded-full mx-auto mb-2"></div>
                        <p className="text-xs sm:text-sm text-gray-700 font-medium leading-tight">{catalogue.category}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Overlay for better text visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20"></div>
                  
                  {/* Click to View indicator */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="bg-white/95 backdrop-blur-sm rounded-lg py-2 px-3 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="inline-flex items-center gap-1 text-xs text-gray-800 font-medium">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        Click to View
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-gray-900/90 backdrop-blur-sm text-white px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg text-xs font-medium">
                    {catalogue.category}
                  </span>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300">
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/95 backdrop-blur-sm rounded-full p-3 shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5 md:p-6">
                <div className="flex items-start gap-2 sm:gap-3 mb-3">
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 leading-tight line-clamp-2">
                    {catalogue.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                  {catalogue.description}
                </p>
                
                {/* File Info */}
                <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 mb-4 sm:mb-5">
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {catalogue.pages}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    {catalogue.size}
                  </span>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <button
                    onClick={() => openPdfInNewTab(catalogue.thumbnail)}
                    className="flex-1 bg-indigo-900 hover:from-indigo-900 hover:to-indigo-900 text-white py-2.5 sm:py-3 px-4 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-lg active:scale-[0.98] min-h-[40px] sm:min-h-[44px]"
                    type="button"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span>Open in New Tab</span>
                  </button>
                  <button
                    onClick={() => handleDownload(catalogue.downloadUrl, `${catalogue.title}.pdf`)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 sm:py-3 px-4 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 min-h-[40px] sm:min-h-[44px]"
                    type="button"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Information Section */}
        <div className="mt-8 sm:mt-12">
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-200">
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
              {/* Desktop Info */}
              <div className="flex items-start gap-3">
                <div className="text-2xl sm:text-3xl">💻</div>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-1 sm:mb-2">Desktop Experience</h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Click "Open in New Tab" to view PDFs directly in your browser with full navigation controls, or download for offline viewing.
                  </p>
                </div>
              </div>
              
              {/* Mobile Info */}
              <div className="flex items-start gap-3">
                <div className="text-2xl sm:text-3xl">📱</div>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-gray-900 mb-1 sm:mb-2">Mobile Optimized</h4>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    PDFs open in a new tab for easy viewing. You can also download them directly to your device for offline access.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Download All Section */}
        <div className="mt-6 sm:mt-8 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 bg-indigo-900 text-white p-4 sm:p-6 rounded-xl shadow-lg">
            <div className="text-center sm:text-left">
              <h4 className="text-sm sm:text-base font-semibold mb-1">Need All Catalogs?</h4>
              <p className="text-xs sm:text-sm opacity-90">Download our complete catalog collection</p>
            </div>
            <button
              onClick={() => {
                catalogues.forEach((catalogue, index) => {
                  setTimeout(() => {
                    handleDownload(catalogue.downloadUrl, `${catalogue.title}.pdf`);
                  }, index * 500); // Stagger downloads to avoid browser limits
                });
              }}
              className="bg-white text-gray-900 hover:bg-gray-100 px-4 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
              type="button"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
              </svg>
              Download All
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}