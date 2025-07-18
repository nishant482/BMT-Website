'use client';

import { useCallback } from 'react';

export default function CataloguesGrid() {
  const catalogues = [
    {
      id: 1,
      title: 'BMT Electronics Product Catalog 2025',
      description: 'Comprehensive catalog showcasing our complete range of mobile chargers, car chargers, power banks, USB cables, and cutting-edge IoT products for OEM partners worldwide.',
      thumbnail: '/Catalogue_2023.pdf',
      pages: '32 pages',
      size: '5.2 MB',
      category: 'BMT Electronics',
      downloadUrl: '/Catalogue_2023.pdf',
    }
  ];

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

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-100 to-gray-200 min-h-screen w-full flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="mb-6">
            <span className="bg-orange-600/20 text-orange-700 px-6 py-2 rounded-full text-sm font-semibold border border-orange-400/30">
              📱 BMT Electronics Catalog
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 md:mb-6 leading-tight">
            Explore Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-teal-500">
              Electronics Portfolio
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Download our comprehensive catalog to discover our premium quality electronics solutions designed for OEM partners and global distribution.
          </p>
        </div>

        {/* Catalogues Grid */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 sm:gap-8 w-full">
          {catalogues.map((catalogue) => (
            <div
              key={catalogue.id}
              className="bg-white/80 backdrop-blur-md rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-200/50"
            >
              {/* Catalogue PDF Preview */}
              <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
                <object
                  data={`${catalogue.thumbnail}#page=1&view=fitH&toolbar=0`}
                  type="application/pdf"
                  className="w-full h-full"
                >
                  <p className="text-gray-600 text-center p-4">
                    Unable to display PDF.{' '}
                    <a href={catalogue.downloadUrl} className="text-orange-600 underline hover:text-orange-800">
                      Download it here
                    </a>.
                  </p>
                </object>
                <div className="absolute top-3 left-3">
                  <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                    {catalogue.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-white/90 text-gray-700 px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                    PDF
                  </span>
                </div>
              </div>

              {/* Catalogue Content */}
              <div className="p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3 group-hover:text-orange-600 transition-colors">
                  {catalogue.title}
                </h3>
                <p className="text-gray-600 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">
                  {catalogue.description}
                </p>
                
                {/* Product Categories */}
                <div className="mb-4 sm:mb-6">
                  <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
                    <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded">Mobile Chargers</span>
                    <span className="bg-teal-100 text-teal-700 px-2 py-1 rounded">Car Chargers</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded">Power Banks</span>
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded">USB Cables</span>
                    <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded">IoT Products</span>
                  </div>
                </div>

                {/* File Info */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4 sm:mb-6">
                  <span className="flex items-center">
                    <i className="ri-file-text-line mr-1"></i>
                    {catalogue.pages}
                  </span>
                  <span className="flex items-center">
                    <i className="ri-download-line mr-1"></i>
                    {catalogue.size}
                  </span>
                </div>
                
                {/* Download Button */}
                <div className="text-center">
                  <button
                    onClick={() => handleDownload(catalogue.downloadUrl, `${catalogue.title}.pdf`)}
                    className="w-full bg-gradient-to-r from-orange-600 to-teal-600 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-medium text-sm sm:text-base hover:from-orange-700 hover:to-teal-700 transition-colors duration-300 flex items-center justify-center"
                  >
                    <i className="ri-download-line mr-2"></i>
                    Download Electronics Catalog
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-200/50">
            <h4 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Need OEM Partnership Information?</h4>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Contact our sales team for custom quotations, bulk pricing, and OEM partnership opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Request OEM Quote
              </button>
              <button className="border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Contact Sales Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}