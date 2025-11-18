'use client';

export default function CataloguesHero() {
  return (
    <section 
      className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-teal-900 via-blue-800 to-indigo-900"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Professional%20business%20catalogues%20and%20brochures%20display%2C%20modern%20office%20environment%20with%20product%20documentation%20and%20marketing%20materials%2C%20corporate%20literature%20showcase&width=1920&height=1080&seq=catalogues-hero-1&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-6">
            <span className="bg-indigo-900 text-white px-6 py-3 rounded-full text-sm font-medium border border-teal-400/30">
               Download Resources
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
            Product Catalogues &
            <span className="block text-indigo-600 bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-900">
              Technical Documentation
            </span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
            Access comprehensive product information, technical specifications, and detailed 
            documentation to help you make informed decisions about our solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-indigo-900 to-indigo-900 hover:from-teal-600 hover:to-indigo-700 text-white px-10 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 text-lg whitespace-nowrap">
              Browse Catalogues
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-10 py-4 rounded-lg font-semibold transition-all duration-300 text-lg whitespace-nowrap">
              Request Custom Info
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}