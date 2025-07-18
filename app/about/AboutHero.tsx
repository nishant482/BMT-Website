'use client';

export default function AboutHero() {
  return (
    <section 
      className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20electronics%20manufacturing%20company%20headquarters%20building%20exterior%20with%20professional%20corporate%20architecture%2C%20BMT%20Electrinno%20Topology%20Industries%20facility%20with%20contemporary%20design%20and%20company%20signage&width=1920&height=1080&seq=bmt-about-hero-1&orientation=landscape')`,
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
              🏢 About Our Company
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
            Leading Electronics
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-300">
              Manufacturing Excellence
            </span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
            Since our inception, BMT – Electrinno Topology Industries has been committed to 
            delivering world-class electronic products that power the modern world through 
            innovative OEM partnerships and manufacturing excellence.
          </p>
          
         
        </div>
      </div>
    </section>
  );
}