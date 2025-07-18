'use client';

export default function AboutUsTeam() {
  const teamMembers = [
    {
      name: 'Rajesh Kumar',
      position: 'Chief Executive Officer',
      description: 'Visionary leader with 15+ years of experience in technology and business strategy.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Indian%20CEO%20executive%20in%20formal%20business%20suit%2C%20confident%20corporate%20leader%20headshot%2C%20modern%20office%20background%2C%20executive%20portrait%20style&width=300&height=300&seq=team-ceo-1&orientation=squarish',
      linkedin: '#',
      email: 'rajesh@company.com'
    },
    {
      name: 'Priya Sharma',
      position: 'Chief Technology Officer',
      description: 'Technology expert leading innovation and technical excellence across all projects.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Indian%20female%20CTO%20in%20business%20attire%2C%20technology%20executive%20headshot%2C%20contemporary%20office%20environment%2C%20leadership%20portrait&width=300&height=300&seq=team-cto-1&orientation=squarish',
      linkedin: '#',
      email: 'priya@company.com'
    },
    {
      name: 'Amit Patel',
      position: 'Head of Development',
      description: 'Full-stack architect with expertise in modern web and mobile technologies.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Indian%20software%20development%20head%2C%20tech%20team%20leader%20in%20casual%20business%20attire%2C%20modern%20development%20office%20background&width=300&height=300&seq=team-dev-1&orientation=squarish',
      linkedin: '#',
      email: 'amit@company.com'
    },
    {
      name: 'Sneha Reddy',
      position: 'Director of Operations',
      description: 'Operations specialist ensuring smooth project delivery and client satisfaction.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Indian%20operations%20director%2C%20business%20woman%20in%20formal%20attire%2C%20corporate%20office%20setting%2C%20management%20team%20portrait&width=300&height=300&seq=team-ops-1&orientation=squarish',
      linkedin: '#',
      email: 'sneha@company.com'
    }
  ];

  const departments = [
    {
      name: 'Development Team',
      count: '25+',
      description: 'Full-stack developers, mobile app specialists, and software architects',
      icon: 'ri-code-line',
      color: 'bg-blue-500'
    },
    {
      name: 'Design Team',
      count: '8+',
      description: 'UI/UX designers, graphic designers, and creative professionals',
      icon: 'ri-palette-line',
      color: 'bg-purple-500'
    },
    {
      name: 'Quality Assurance',
      count: '6+',
      description: 'QA engineers and testing specialists ensuring product quality',
      icon: 'ri-shield-check-line',
      color: 'bg-green-500'
    },
    {
      name: 'Project Management',
      count: '5+',
      description: 'Project managers and business analysts managing client relationships',
      icon: 'ri-user-settings-line',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Leadership Team */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
            Our Leadership
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Meet Our
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-teal-600">
              Leadership Team
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our experienced leadership team brings together decades of industry expertise 
            to guide our company&apos;s vision and drive innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
                <div className="relative">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <div className="text-orange-600 font-medium mb-3">{member.position}</div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.description}</p>
                  
                  <div className="flex space-x-3">
                    <a 
                      href={member.linkedin} 
                      className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                    >
                      <i className="ri-linkedin-fill text-sm"></i>
                    </a>
                    <a 
                      href={`mailto:${member.email}`} 
                      className="w-8 h-8 bg-gray-600 text-white rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                    >
                      <i className="ri-mail-line text-sm"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Departments */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Team Structure</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our diverse team of professionals work collaboratively across different 
              departments to deliver exceptional results for our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departments.map((dept, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className={`w-16 h-16 ${dept.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${dept.icon} text-white text-2xl`}></i>
                  </div>
                  
                  <div className="text-3xl font-bold text-gray-900 mb-2">{dept.count}</div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">{dept.name}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{dept.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join Our Team CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-orange-500 to-teal-500 rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Want to Join Our Team?</h3>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              We&apos;re always looking for talented individuals who share our passion for technology 
              and innovation. Explore career opportunities with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                View Open Positions
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                Send Your Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}