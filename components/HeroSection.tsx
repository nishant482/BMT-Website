'use client';

export default function HeroSection() {
  return (
    <section 
      className="relative min-h-screen flex items-center bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900"
      style={{
        backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20professional%20IT%20office%20environment%20with%20sleek%20computers%2C%20servers%2C%20and%20digital%20technology%20infrastructure%2C%20corporate%20business%20setting%20with%20blue%20and%20purple%20lighting%2C%20professional%20workspace%20with%20coding%20screens%20and%20data%20visualization%2C%20clean%20minimalist%20design%2C%20high-tech%20atmosphere&width=1920&height=1080&seq=hero-bg-1&orientation=landscape')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundBlendMode: 'overlay'
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="mb-6">
              <span className="bg-blue-600/20 text-blue-200 px-4 py-2 rounded-full text-sm font-medium border border-blue-400/30">
                🚀 Leading IT Solutions Provider in India
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Transform Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Digital Future
              </span>
              with Expert IT Services
            </h1>
            
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              We deliver cutting-edge web development, mobile apps, software solutions, and digital marketing services that drive business growth and innovation across India and globally.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
                Start Your Project
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-4 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap">
                View Our Work
              </button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 py-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">50+</div>
                <div className="text-sm text-gray-300">Successful Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">14+</div>
                <div className="text-sm text-gray-300">Years of experience with proud</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">1200+</div>
                <div className="text-sm text-gray-300">Colleagues & counting more daily</div>
              </div>
            </div>
          </div>
          
          {/* Right Content - Features */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-code-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-white">Custom Development</h3>
              </div>
              <p className="text-gray-200">Tailored web and mobile solutions built with latest technologies</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-smartphone-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-white">Mobile First Approach</h3>
              </div>
              <p className="text-gray-200">Responsive designs that work perfectly on all devices</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mr-4">
                  <i className="ri-rocket-line text-white text-xl"></i>
                </div>
                <h3 className="text-xl font-semibold text-white">Fast Delivery</h3>
              </div>
              <p className="text-gray-200">Quick turnaround times without compromising quality</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}