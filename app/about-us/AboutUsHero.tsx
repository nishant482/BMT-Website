'use client';

export default function AboutUsHero() {
  return (
    <section 
      className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-blue-900 via-indigo-800 to-purple-900"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Professional%20corporate%20team%20meeting%20in%20modern%20office%20boardroom%2C%20diverse%20group%20of%20business%20professionals%20collaborating%2C%20contemporary%20corporate%20environment%20with%20natural%20lighting&width=1920&height=1080&seq=about-hero-1&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-6">
            <span className="bg-blue-500/20 text-blue-400 px-6 py-3 rounded-full text-sm font-medium border border-blue-400/30">
              🏢 About Our Company
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
            Building The Future of
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-teal-400">
              Technology Solutions
            </span>
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
            Since our inception, we've been committed to delivering innovative technology solutions 
            that transform businesses and drive digital transformation across industries.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-orange-400 mb-2">2015</div>
              <div className="text-sm text-gray-200">Founded</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-teal-400 mb-2">500+</div>
              <div className="text-sm text-gray-200">Projects</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-blue-400 mb-2">150+</div>
              <div className="text-sm text-gray-200">Clients</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-green-400 mb-2">50+</div>
              <div className="text-sm text-gray-200">Team Members</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}