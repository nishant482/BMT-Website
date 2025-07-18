'use client';

export default function AboutUsValues() {
  const values = [
    {
      icon: 'ri-lightbulb-line',
      title: 'Innovation',
      description: 'We constantly push the boundaries of technology to deliver cutting-edge solutions that drive business transformation.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Integrity',
      description: 'We build trust through transparency, honest communication, and ethical business practices in everything we do.',
      color: 'from-blue-500 to-indigo-500'
    },
    {
      icon: 'ri-award-line',
      title: 'Excellence',
      description: 'We are committed to delivering exceptional quality in every project, exceeding client expectations consistently.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: 'ri-team-line',
      title: 'Collaboration',
      description: 'We believe in the power of teamwork, fostering partnerships that create mutual success and long-term relationships.',
      color: 'from-green-500 to-teal-500'
    }
  ];

  const missions = [
    {
      title: 'Our Mission',
      description: 'To empower businesses with innovative technology solutions that drive growth, efficiency, and competitive advantage in the digital marketplace.',
      icon: 'ri-target-line',
      color: 'bg-gradient-to-r from-orange-500 to-red-500'
    },
    {
      title: 'Our Vision',
      description: 'To be the leading technology partner that transforms businesses globally through innovative solutions and exceptional service delivery.',
      icon: 'ri-eye-line',
      color: 'bg-gradient-to-r from-blue-500 to-teal-500'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Values Section */}
        <div className="text-center mb-16">
          <div className="inline-block bg-teal-100 text-teal-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Our Core Values
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Drives
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-teal-600">
              Our Success
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our values form the foundation of everything we do, guiding our decisions 
            and shaping our relationships with clients, partners, and team members.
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

        {/* Achievement Stats */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg mt-16">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Achievements</h3>
            <p className="text-lg text-gray-600">Numbers that reflect our commitment to excellence</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group">
              <div className="text-4xl font-bold text-orange-600 mb-2 group-hover:scale-110 transition-transform">99%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </div>
            
            <div className="group">
              <div className="text-4xl font-bold text-teal-600 mb-2 group-hover:scale-110 transition-transform">500+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            
            <div className="group">
              <div className="text-4xl font-bold text-blue-600 mb-2 group-hover:scale-110 transition-transform">50+</div>
              <div className="text-gray-600">Team Members</div>
            </div>
            
            <div className="group">
              <div className="text-4xl font-bold text-purple-600 mb-2 group-hover:scale-110 transition-transform">8+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}