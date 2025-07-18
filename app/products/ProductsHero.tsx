'use client';

export default function ProductsHero() {
  return (
    <section 
      className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-blue-900 via-purple-800 to-indigo-900"
      style={{
        backgroundImage: `url('/WhatsApp Image 2025-07-16 at 11.26.40 AM.jpeg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-6">
            <span className="bg-orange-500/20 text-orange-400 px-6 py-3 rounded-full text-sm font-medium border border-orange-400/30">
              💼 Our Products
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
            Innovative Technology
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-teal-400">
              Solutions & Products
            </span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
            Discover our comprehensive range of cutting-edge technology products designed to 
            transform your business operations and drive sustainable growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-10 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-lg whitespace-nowrap">
              Explore Products
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-10 py-4 rounded-lg font-semibold transition-all duration-300 text-lg whitespace-nowrap">
              Download Catalog
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}