'use client';

export default function AboutHero() {
  return (
    <section 
      className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900"
      style={{
        backgroundImage: `url('WhatsApp Image 2025-08-24 at 10.33.54 AM (1).jpeg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-6">
            <span className="bg-indigo-900 text-white px-6 py-3 rounded-full text-sm font-medium border border-orange-400/30">
               About Our Company
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
            Leading Electronics
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-300">
              Manufacturing Excellence
            </span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
            Since our inception, BMT has been committed to 
            delivering world-class electronic products that power the modern world through 
            innovative OEM partnerships and manufacturing excellence.
          </p>

        </div>
      </div>
    </section>
  );
}