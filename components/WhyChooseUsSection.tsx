'use client';

export default function WhyChooseUsSection() {
  const reasons = [
    {
      icon: 'ri-user-star-line',
      title: 'Expert Team',
      description: 'Our certified professionals bring years of industry experience and cutting-edge technical expertise to every project.',
      color: 'bg-blue-600'
    },
    {
      icon: 'ri-time-line',
      title: 'On-Time Delivery',
      description: 'We understand the importance of deadlines and consistently deliver projects on time without compromising quality.',
      color: 'bg-green-600'
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: 'Cost-Effective Solutions',
      description: 'Get maximum value for your investment with our competitive pricing and efficient development processes.',
      color: 'bg-purple-600'
    },
    {
      icon: 'ri-customer-service-line',
      title: '24/7 Support',
      description: 'Round-the-clock technical support and maintenance services to ensure your systems run smoothly.',
      color: 'bg-orange-600'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality control processes ensure bug-free, high-performance solutions.',
      color: 'bg-red-600'
    },
    {
      icon: 'ri-rocket-line',
      title: 'Latest Technologies',
      description: 'We stay updated with the latest tech trends and use modern frameworks and tools for optimal results.',
      color: 'bg-indigo-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Makes Us
            <span className="block text-blue-600">Stand Out</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine technical excellence with business understanding to deliver solutions 
            that not only meet your requirements but exceed your expectations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 h-full">
                <div className={`w-16 h-16 ${reason.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`${reason.icon} text-white text-2xl`}></i>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Development Process</h3>
            <p className="text-lg text-gray-600">
              A proven methodology that ensures successful project delivery
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery & Planning',
                description: 'We analyze your requirements and create a detailed project roadmap',
                icon: 'ri-search-line'
              },
              {
                step: '02',
                title: 'Design & Prototype',
                description: 'Create wireframes and prototypes to visualize the final product',
                icon: 'ri-palette-line'
              },
              {
                step: '03',
                title: 'Development & Testing',
                description: 'Build and rigorously test your solution using best practices',
                icon: 'ri-code-line'
              },
              {
                step: '04',
                title: 'Launch & Support',
                description: 'Deploy your solution and provide ongoing maintenance support',
                icon: 'ri-rocket-line'
              }
            ].map((process, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <i className={`${process.icon} text-white text-2xl`}></i>
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {process.step}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{process.title}</h4>
                <p className="text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-blue-100">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">48hrs</div>
              <div className="text-blue-100">Average Response Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-blue-100">Technologies Mastered</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-100">On-Time Delivery</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}