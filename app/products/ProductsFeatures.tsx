'use client';

export default function ProductsFeatures() {
  const features = [
    {
      icon: 'ri-flashlight-line',
      title: 'Fast Charging Technology',
      description: 'Advanced charging solutions with quick charge protocols and high-efficiency power delivery for all devices.'
    },
    {
      icon: 'ri-award-line',
      title: 'Quality Certified',
      description: 'All products meet international quality standards with CE, FCC, RoHS certifications for global OEM compliance.'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Safety Protection',
      description: 'Built-in safety features including over-voltage, over-current, and short-circuit protection for device safety.'
    },
    {
      icon: 'ri-global-line',
      title: 'Universal Compatibility',
      description: 'Compatible with all major smartphone brands and devices, ensuring broad market appeal for OEMs.'
    },
    {
      icon: 'ri-settings-3-line',
      title: 'OEM Customization',
      description: 'Flexible customization options for branding, packaging, and specifications to meet your OEM requirements.'
    },
    {
      icon: 'ri-truck-line',
      title: 'Reliable Supply Chain',
      description: 'Consistent bulk supply capabilities with efficient logistics and on-time delivery for global markets.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Why Choose
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-teal-600">
              Our Electronics?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our electronics are engineered with cutting-edge technology and rigorous quality control 
            to deliver exceptional performance and reliability for OEM partners worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="bg-gray-50 rounded-2xl p-8 hover:bg-gradient-to-br hover:from-orange-50 hover:to-teal-50 transition-all duration-300 hover:shadow-lg h-full">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <i className={`${feature.icon} text-white text-2xl`}></i>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}