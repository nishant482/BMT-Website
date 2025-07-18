
'use client';

export default function ContactHero() {
  return (
    <section 
      className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-blue-900 via-purple-800 to-indigo-900"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Professional%20business%20communication%20and%20contact%20center%20with%20modern%20office%20environment%2C%20customer%20service%20representatives%20helping%20clients%2C%20contemporary%20corporate%20communication%20workspace&width=1920&height=1080&seq=contact-hero-1&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-6">
            <span className="bg-blue-600/20 text-blue-200 px-6 py-3 rounded-full text-sm font-medium border border-blue-400/30">
              📞 Get In Touch
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
          Contant Us
          </h1>
          
        
          
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="ri-phone-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">Call Us</h3>
              <p className="text-gray-300">+91 90733 00008</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="ri-mail-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">Email Us</h3>
              <p className="text-gray-300">sales@bmtindiatech .in</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <i className="ri-map-pin-line text-white text-xl"></i>
              </div>
              <h3 className="text-lg font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-300">Noida, India</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
