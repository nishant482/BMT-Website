'use client';

export default function AboutMission() {
  const values = [
    {
      icon: 'ri-lightbulb-line',
      title: 'Innovation',
      description: 'Continuously advancing technology to create cutting-edge electronic products that meet evolving market demands.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Quality',
      description: 'Maintaining the highest standards in manufacturing with rigorous quality control and international certifications.',
      color: 'from-blue-800 to-blue-900'
    },
    {
      icon: 'ri-customer-service-line',
      title: 'Partnership',
      description: 'Building long-term relationships with OEMs through reliable service, timely delivery, and customer satisfaction.',
      color: 'from-green-600 to-green-700'
    },
    {
      icon: 'ri-global-line',
      title: 'Global Reach',
      description: 'Expanding our presence worldwide while maintaining local expertise and understanding of regional markets.',
      color: 'from-purple-600 to-purple-700'
    }
  ];

  const missions = [
    {
      title: 'Our Mission',
      description: 'To be the preferred OEM partner for quality electronic products, delivering innovative solutions that power the connected world through excellence in manufacturing.',
      icon: 'ri-eye-line',
      color: 'bg-gradient-to-r from-orange-500 to-orange-600'
    },
    {
      title: 'Our Vision',
      description: 'To become the global leader in electronics manufacturing, setting industry standards for quality, innovation, and sustainability while creating value for all stakeholders.',
      icon: 'ri-eye-line',
      color: 'bg-gradient-to-r from-blue-800 to-blue-900'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Values Section */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Our Core Values
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Values That Drive
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-800">
              Our Success
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our core values guide every decision we make and every product we manufacture, 
            ensuring consistent excellence in all our operations and partnerships.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
                <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`${value.icon} text-white text-2xl`}></i>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                  {value.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8">
          {missions.map((mission, index) => (
            <div key={index} className="group">
              <div className={`${mission.color} rounded-3xl p-8 md:p-12 text-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mr-6">
                    <i className={`${mission.icon} text-white text-2xl`}></i>
                  </div>
                  <h3 className="text-3xl font-bold">{mission.title}</h3>
                </div>
                
                <p className="text-xl leading-relaxed opacity-95">
                  {mission.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}