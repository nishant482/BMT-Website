'use client';

export default function AboutUsTimeline() {
  const milestones = [
    {
      year: '2015',
      title: 'Company Founded',
      description: 'Started as a small team of passionate developers with a vision to transform businesses through technology.',
      icon: 'ri-rocket-line',
      color: 'bg-blue-500'
    },
    {
      year: '2017',
      title: 'First Major Client',
      description: 'Successfully delivered our first enterprise-level project, establishing our reputation in the market.',
      icon: 'ri-handshake-line',
      color: 'bg-green-500'
    },
    {
      year: '2018',
      title: 'Team Expansion',
      description: 'Grew our team to 20+ professionals and expanded our service offerings to include mobile development.',
      icon: 'ri-team-line',
      color: 'bg-purple-500'
    },
    {
      year: '2019',
      title: 'Cloud Services Launch',
      description: 'Launched comprehensive cloud infrastructure services and achieved ISO certification.',
      icon: 'ri-cloud-line',
      color: 'bg-teal-500'
    },
    {
      year: '2021',
      title: '100+ Projects Milestone',
      description: 'Completed over 100 successful projects across various industries and technologies.',
      icon: 'ri-trophy-line',
      color: 'bg-orange-500'
    },
    {
      year: '2022',
      title: 'AI & ML Integration',
      description: 'Incorporated artificial intelligence and machine learning capabilities into our service portfolio.',
      icon: 'ri-brain-line',
      color: 'bg-pink-500'
    },
    {
      year: '2023',
      title: 'Global Expansion',
      description: 'Expanded operations internationally and established partnerships with leading technology providers.',
      icon: 'ri-global-line',
      color: 'bg-indigo-500'
    },
    {
      year: '2024',
      title: 'Innovation Hub',
      description: 'Established our dedicated R&D center focusing on emerging technologies and future innovations.',
      icon: 'ri-lightbulb-line',
      color: 'bg-yellow-500'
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
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-teal-400">
              Define Our Journey
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From humble beginnings to industry leadership, here&apos;s how we&apos;ve grown 
            and evolved over the years to become the trusted technology partner we are today.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-teal-500 rounded-full"></div>
          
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
          <div className="bg-gradient-to-r from-orange-500/20 to-teal-500/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10">
            <h3 className="text-3xl font-bold mb-6">Looking Ahead</h3>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              As we continue to grow and evolve, we remain committed to our mission of 
              delivering innovative technology solutions that drive business success. 
              The future holds exciting possibilities, and we&apos;re ready to embrace them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 whitespace-nowrap">
                Join Our Journey
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}