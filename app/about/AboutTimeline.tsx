'use client';

export default function AboutTimeline() {
  const milestones = [
    {
      year: '2008',
      title: 'Company Founded',
      description: 'BMT – Electrinno Topology Industries established with a focus on quality electronics manufacturing.',
      icon: 'ri-rocket-line',
      color: 'bg-blue-800'
    },
    {
      year: '2010',
      title: 'First OEM Partnership',
      description: 'Secured our first major OEM contract for mobile charger manufacturing, establishing market credibility.',
      icon: 'ri-handshake-line',
      color: 'bg-green-600'
    },
    {
      year: '2012',
      title: 'Product Line Expansion',
      description: 'Expanded manufacturing capabilities to include car chargers and power banks with advanced technology.',
      icon: 'ri-add-circle-line',
      color: 'bg-purple-600'
    },
    {
      year: '2015',
      title: 'International Expansion',
      description: 'Started global operations serving OEMs across Asia, Europe, and North America with quality products.',
      icon: 'ri-global-line',
      color: 'bg-orange-600'
    },
    {
      year: '2018',
      title: 'ISO Certification',
      description: 'Achieved ISO 9001:2015 certification for quality management systems and manufacturing excellence.',
      icon: 'ri-award-line',
      color: 'bg-yellow-600'
    },
    {
      year: '2020',
      title: 'IoT Products Launch',
      description: 'Launched IoT product line including smart charging solutions and connected electronic devices.',
      icon: 'ri-wifi-line',
      color: 'bg-teal-600'
    },
    {
      year: '2022',
      title: '500+ OEM Partners',
      description: 'Reached milestone of serving over 500 OEM partners worldwide across multiple industry sectors.',
      icon: 'ri-trophy-line',
      color: 'bg-red-600'
    },
    {
      year: '2024',
      title: 'Sustainable Manufacturing',
      description: 'Implemented eco-friendly manufacturing processes and sustainable practices for environmental responsibility.',
      icon: 'ri-leaf-line',
      color: 'bg-green-700'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-orange-400/30">
            Our Journey
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Milestones That
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-blue-300">
              Define Our Growth
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From a small electronics manufacturer to a global OEM partner, here&apos;s how we&apos;ve 
            grown and evolved to serve customers worldwide with quality products and services.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-blue-500 rounded-full"></div>
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Content */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                  <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                    <div className="text-2xl font-bold text-orange-400 mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-bold mb-3">{milestone.title}</h3>
                    <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
                
                {/* Timeline Node */}
                <div className="relative z-10">
                  <div className={`w-16 h-16 ${milestone.color} rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20`}>
                    <i className={`${milestone.icon} text-white text-xl`}></i>
                  </div>
                </div>
                
                {/* Empty Space */}
                <div className="w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Vision */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-orange-500/20 to-blue-500/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <h3 className="text-3xl font-bold mb-6">Looking to the Future</h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              As we continue our journey of growth and innovation, we remain committed to our 
              mission of delivering quality electronics that power the connected world. The future 
              holds exciting opportunities for new technologies and global partnerships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
                Join Our Journey
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}