'use client';

export default function ProductsGrid() {
  const products = [
    {
      id: 1,
      title: 'Mobile Chargers',
      description: 'High-quality mobile chargers with fast charging technology, universal compatibility, and safety certifications for OEM integration.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20mobile%20phone%20chargers%20collection%20including%20USB-C%2C%20lightning%2C%20and%20micro%20USB%20chargers%20with%20modern%20design%2C%20white%20background%2C%20product%20photography%20style%20for%20electronics%20manufacturing&width=500&height=300&seq=bmt-mobile-chargers-1&orientation=landscape',
      category: 'Mobile Accessories',
      features: ['Fast Charging Technology', 'Universal Compatibility', 'Safety Certified', 'Compact Design'],
      price: 'OEM Pricing Available'
    },
    {
      id: 2,
      title: 'Car Chargers',
      description: 'Premium automotive charging solutions with dual USB ports, rapid charging, and built-in safety features for vehicle integration.',
      image: 'https://readdy.ai/api/search-image?query=Modern%20car%20chargers%20with%20dual%20USB%20ports%20and%20LED%20indicators%2C%20automotive%20charging%20accessories%20for%20vehicles%2C%20professional%20product%20photography%20with%20clean%20background&width=500&height=300&seq=bmt-car-chargers-1&orientation=landscape',
      category: 'Automotive',
      features: ['Dual USB Ports', 'Rapid Charging', 'Over-voltage Protection', 'LED Indicator'],
      price: 'Bulk Orders Available'
    },
    {
      id: 3,
      title: 'Power Banks',
      description: 'Portable power solutions with high-capacity batteries, multiple charging ports, and advanced power management systems.',
      image: 'https://readdy.ai/api/search-image?query=Premium%20power%20banks%20with%20LED%20display%20showing%20battery%20percentage%2C%20portable%20charging%20devices%20with%20multiple%20USB%20ports%2C%20modern%20electronics%20design%20for%20OEM%20manufacturing&width=500&height=300&seq=bmt-power-banks-1&orientation=landscape',
      category: 'Portable Power',
      features: ['High Capacity Battery', 'Multiple Ports', 'Fast Charging', 'Digital Display'],
      price: 'Custom Capacity Options'
    },
    {
      id: 4,
      title: 'USB Cables',
      description: 'Durable USB cables with reinforced connectors, high-speed data transfer, and multiple connector types for various devices.',
      image: 'https://readdy.ai/api/search-image?query=Various%20USB%20cables%20including%20USB-C%2C%20lightning%2C%20and%20micro%20USB%20cables%20alongside%20IoT%20devices%20and%20sensors%2C%20modern%20electronics%20accessories%20for%20manufacturing%20and%20OEM%20integration&width=500&height=300&seq=bmt-usb-iot-1&orientation=landscape',
      category: 'Connectivity',
      features: ['Reinforced Connectors', 'High-Speed Transfer', 'Multiple Types', 'Tangle-Free Design'],
      price: 'Volume Discounts'
    },
    {
      id: 5,
      title: 'IoT Smart Plugs',
      description: 'Cutting-edge smart plugs with Wi-Fi connectivity, remote control capabilities, and energy monitoring for smart home integration.',
      image: './innovative-smartphone-charger-advanced-technology-concept.jpg',
      category: 'IoT Products',
      features: ['Wi-Fi Connectivity', 'Remote Control', 'Energy Monitoring', 'Voice Control'],
      price: 'OEM Integration'
    },
    {
      id: 6,
      title: 'IoT Sensors',
      description: 'Advanced IoT sensor modules for temperature, humidity, motion detection with wireless connectivity and low power consumption.',
      image: './top-view-wi-fi-router-with-smartphone-vacuum-cleaner.jpg',
      category: 'IoT Products',
      features: ['Multi-sensor Module', 'Wireless Connectivity', 'Low Power Design', 'Real-time Data'],
      price: 'Custom Solutions'
    },
    {
      id: 7,
      title: 'Wireless Chargers',
      description: 'Innovative wireless charging pads with Qi standard compatibility, efficient power transfer, and sleek design for modern devices.',
      image: 'flatlay-smartphone-accessories.jpg',
      category: 'Wireless Technology',
      features: ['Qi Standard Compatible', 'Efficient Power Transfer', 'LED Status Indicator', 'Non-slip Design'],
      price: 'Competitive Pricing'
    },
    {
      id: 8,
      title: 'IoT Gateway Modules',
      description: 'Professional IoT gateway solutions for device connectivity, data processing, and cloud integration with enterprise-grade security.',
      image: 'top-view-wi-fi-router-with-vacuum-cleaner.jpg',
      category: 'IoT Products',
      features: ['Multi-protocol Support', 'Edge Processing', 'Cloud Integration', 'Enterprise Security'],
      price: 'Enterprise Pricing'
    }
  ];

  const categories = ['All', 'Mobile Accessories', 'Automotive', 'Portable Power', 'Connectivity', 'IoT Products', 'Wireless Technology'];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Product
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-teal-600">
              Portfolio
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Supplying quality electronics to OEMs worldwide. Specialized in Mobile Chargers, Car Chargers, Power Banks, USB Cables, and cutting-edge IoT products.
          </p>
        </div>

     

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {product.category}
                  </span>
                </div>
              </div>
              
              {/* Product Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">
                  {product.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                  {product.description}
                </p>
                
                {/* Features */}
                <div className="space-y-2 mb-6">
                  {product.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-600">
                      <i className="ri-check-line text-green-500 mr-2"></i>
                      {feature}
                    </div>
                  ))}
                </div>
                
                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="text-lg font-bold text-orange-600">
                    {product.price}
                  </div>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium transition-colors text-sm whitespace-nowrap">
                    Learn More
                  </button>
                  <button className="flex-1 border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white py-2 px-4 rounded-lg font-medium transition-colors text-sm whitespace-nowrap">
                    Get Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

       
      </div>
    </section>
  );
}