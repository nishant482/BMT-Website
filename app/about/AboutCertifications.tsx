'use client';

export default function AboutCertifications() {
  const certifications = [
    {
      name: 'ISO 9001:2015',
      description: 'Quality Management System certification ensuring consistent product quality and customer satisfaction.',
      icon: 'ri-award-line',
      color: 'bg-blue-600',
      image: 'https://readdy.ai/api/search-image?query=ISO%209001%20quality%20management%20certification%20certificate%20for%20electronics%20manufacturing%20company%20with%20official%20seal%20and%20credentials&width=300&height=200&seq=iso-cert-1&orientation=landscape'
    },
    {
      name: 'CE Marking',
      description: 'European Conformity marking indicating compliance with EU safety, health, and environmental requirements.',
      icon: 'ri-shield-check-line',
      color: 'bg-green-600',
      image: 'https://readdy.ai/api/search-image?query=CE%20marking%20certification%20for%20electronic%20products%20showing%20European%20conformity%20compliance%20for%20mobile%20chargers%20and%20power%20banks&width=300&height=200&seq=ce-cert-1&orientation=landscape'
    },
    {
      name: 'FCC Certification',
      description: 'Federal Communications Commission approval for electronic devices ensuring electromagnetic compatibility.',
      icon: 'ri-radio-line',
      color: 'bg-purple-600',
      image: 'https://readdy.ai/api/search-image?query=FCC%20certification%20document%20for%20electronic%20devices%20showing%20Federal%20Communications%20Commission%20approval%20for%20electromagnetic%20compatibility&width=300&height=200&seq=fcc-cert-1&orientation=landscape'
    },
    {
      name: 'RoHS Compliance',
      description: 'Restriction of Hazardous Substances compliance ensuring environmentally safe electronic products.',
      icon: 'ri-leaf-line',
      color: 'bg-green-700',
      image: 'https://readdy.ai/api/search-image?query=RoHS%20compliance%20certificate%20for%20electronic%20products%20showing%20restriction%20of%20hazardous%20substances%20compliance%20for%20environmental%20safety&width=300&height=200&seq=rohs-cert-1&orientation=landscape'
    }
  ];

  const qualityStats = [
    {
      value: '99.9%',
      label: 'Quality Rate',
      icon: 'ri-check-line',
      color: 'text-green-600'
    },
    {
      value: '100%',
      label: 'Testing Coverage',
      icon: 'ri-microscope-line',
      color: 'text-blue-600'
    },
    {
      value: '24/7',
      label: 'Quality Monitoring',
      icon: 'ri-time-line',
      color: 'text-orange-600'
    },
    {
      value: '15+',
      label: 'Years Experience',
      icon: 'ri-trophy-line',
      color: 'text-purple-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">

        {/* Certifications Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Certifications</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our certifications reflect our dedication to global standards and quality assurance in electronics manufacturing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {certifications.map((cert, index) => (
            <div key={index} className="text-center border border-gray-200 rounded-2xl p-6 shadow hover:shadow-lg transition-all">
              <div className={`w-14 h-14 ${cert.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <i className={`${cert.icon} text-white text-2xl`}></i>
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">{cert.name}</h4>
              <p className="text-sm text-gray-600 mb-4">{cert.description}</p>
              <img src={cert.image} alt={cert.name} className="mx-auto rounded-md" />
            </div>
          ))}
        </div>

        {/* Quality Stats */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Quality Performance</h3>
            <p className="text-lg text-gray-600">Numbers that reflect our commitment to excellence</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {qualityStats.map((stat, index) => (
              <div key={index} className="group">
                <div className={`w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <i className={`${stat.icon} text-2xl ${stat.color}`}></i>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Process */}
        <div className="bg-gradient-to-r from-orange-500 to-blue-800 rounded-3xl p-8 md:p-12 text-white">
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-6">Our Quality Process</h3>
            <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
              Every product undergoes rigorous testing and quality control processes to ensure 
              it meets international standards before reaching our OEM partners.
            </p>

            <div className="grid md:grid-cols-4 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="ri-tools-line text-white text-2xl"></i>
                </div>
                <h4 className="font-bold mb-2">Raw Material Testing</h4>
                <p className="text-sm opacity-90">Comprehensive testing of all incoming materials</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="ri-settings-line text-white text-2xl"></i>
                </div>
                <h4 className="font-bold mb-2">Production Control</h4>
                <p className="text-sm opacity-90">Real-time monitoring during manufacturing</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="ri-microscope-line text-white text-2xl"></i>
                </div>
                <h4 className="font-bold mb-2">Final Inspection</h4>
                <p className="text-sm opacity-90">Thorough quality checks before packaging</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <i className="ri-truck-line text-white text-2xl"></i>
                </div>
                <h4 className="font-bold mb-2">Delivery Assurance</h4>
                <p className="text-sm opacity-90">Safe packaging and timely delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
