'use client';

export default function AboutUsStory() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
              Our Story
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              From Vision to
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-teal-600">
                Industry Leadership
              </span>
            </h2>
            
            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed">
                Founded in 2015 by a team of passionate technologists, our company began with a 
                simple yet powerful vision: to bridge the gap between complex technology and 
                practical business solutions. What started as a small team of developers has 
                grown into a comprehensive IT solutions provider.
              </p>
              
              <p className="text-lg leading-relaxed">
                Over the years, we&apos;ve evolved from a startup focused on web development to a 
                full-service technology partner offering everything from custom software development 
                to enterprise-grade infrastructure solutions. Our growth has been driven by our 
                commitment to innovation, quality, and customer success.
              </p>
              
              <p className="text-lg leading-relaxed">
                Today, we proudly serve clients across multiple industries, from startups to 
                Fortune 500 companies, helping them navigate their digital transformation 
                journeys with confidence and expertise.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img 
              src="https://readdy.ai/api/search-image?query=Modern%20corporate%20office%20environment%20showing%20company%20growth%20and%20success%2C%20professional%20workspace%20with%20employees%20collaborating%2C%20contemporary%20business%20setting%20with%20achievement%20awards%20and%20recognition&width=600&height=500&seq=about-story-1&orientation=landscape"
              alt="Company Growth Story"
              className="w-full rounded-2xl shadow-2xl"
            />
            
            {/* Floating Achievement Cards */}
            <div className="absolute -top-6 -right-6 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl">
              <div className="text-2xl font-bold mb-1">8+ Years</div>
              <div className="text-sm opacity-90">of Excellence</div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-4">
                  <i className="ri-trophy-line text-teal-600 text-xl"></i>
                </div>
                <div>
                  <div className="font-bold text-gray-900">Industry Leader</div>
                  <div className="text-sm text-gray-600">Technology Solutions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}