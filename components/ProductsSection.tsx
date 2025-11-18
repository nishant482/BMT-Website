'use client';

import { useState, useEffect, useRef } from 'react';

import Link from 'next/link';

export default function ProductsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const productCategories = [
    { name: 'Mobile Chargers', icon: 'M5-removebg-preview.png', items: '12 items' },
    { name: 'Car Chargers', icon: 'C2-removebg-preview.png', items: '8 items' },
    { name: 'Power Banks', icon: 'pb4-removebg-preview.png', items: '15 items' },

    { name: 'Speakers', icon: 's1removebgpreview.png', items: '10 items' },
    { name: 'Soundbars', icon: 'sb1-removebg-preview.png', items: '6 items' },
    { name: 'IOT', icon: 'iot1-removebg-preview.png', items: '4 items' },
    { name: 'TWS', icon: 'T1-removebg-preview.png', items: '9 items' },
        { name: 'Extension', icon: 'ex1.png', items: '9 items' }
  ];

  const featuredProducts = [
    {
      id: 1,
      category: '10W Sprint',
      title: '10W fast charging',
      subtitle: 'Single Output Port A.',
      price: 'AC Input 100V-240VAC',
      bgColor: 'bg-gradient-to-br from-orange-100 to-orange-50',
      textColor: 'text-orange-900',
      image: '/M5-removebg-preview.png',
      buttonColor: 'bg-orange-600 hover:bg-orange-700'
    },
    {
      id: 2,
      category: '219 (12W)',
      title: 'Dual USB Car Charger',
      subtitle: 'Material: Alumium+PC',
      price: 'INPUT: 12-24V',
      bgColor: 'bg-gradient-to-br from-pink-100 to-rose-50',
      textColor: 'text-pink-900',
      image: 'C2-removebg-preview.png',
      buttonColor: 'bg-pink-600 hover:bg-pink-700'
    },
    {
      id: 3,
      category: 'YD-108',
      title: 'Type-C Charging Port',
      subtitle: '800 mAh Battery',
      price: '10m Bluetooth Distance',
      bgColor: 'bg-gradient-to-br from-blue-100 to-indigo-50',
      textColor: 'text-blue-900',
      image: 's1removebgpreview.png',
      buttonColor: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      id: 4,
      category: 'PBK169-10K 12W',
      title: 'Battery：1260110 x 1pcs',
      subtitle: 'Material：PC+ABS',
      price: 'Color：Black, White',
      bgColor: 'bg-gradient-to-br from-gray-100 to-gray-50',
      textColor: 'text-gray-900',
      image: 'pb4-removebg-preview.png',
      buttonColor: 'bg-gray-800 hover:bg-gray-900'
    },
    {
      id: 5,
      category: ' BMTEBW20132S1A1C',
      title: '2500W 2 AC Outputs',
      subtitle: 'Dual Output Port A & C',
      price: 'AC Input 100V-240VAC',
      bgColor: 'bg-gradient-to-br from-teal-100 to-cyan-50',
      textColor: 'text-teal-900',
      image: 'ex2-removebg-preview (1).png',
      buttonColor: 'bg-teal-600 hover:bg-teal-700'
    },
    {
      id: 6,
      category: ' TS-4N01',
      title: ' 4 LIGHT SWITCH.',
      subtitle: 'Connectivity: Wi-Fi',
      price: ' Fits in Standard Modular Fittings ',
      bgColor: 'bg-gradient-to-br from-purple-100 to-violet-50',
      textColor: 'text-purple-900',
      image: 'iot1-removebg-preview.png',
      buttonColor: 'bg-purple-600 hover:bg-purple-700'
    }
  ];

  return (
    <section ref={sectionRef} className=" bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className={`transform transition-all duration-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our complete range of electronic accessories and devices
            </p>
          </div>
        </div>

        {/* Product Categories */}
        <Link href="products">
        <div className={`grid grid-cols-4 md:grid-cols-8 gap-4 mb-16 transform transition-all duration-800 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          {productCategories.map((category, index) => (
            <div key={index} className="text-center group cursor-pointer">
             <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-2xl flex items-center justify-center group-hover:bg-gray-200 transition-all duration-200">
  <img 
    src={category.icon} 
    alt={category.name} 
    className="w-10 h-10 object-contain" 
  />
</div>

              <h3 className="text-sm font-medium text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                {category.name}
              </h3>
             
            </div>
          ))}
        </div> </Link>

        {/* Featured Products Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transform transition-all duration-800 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}>
          
          {/* Large Product Card 1 */}
          <div className={`${featuredProducts[0].bgColor} rounded-3xl p-8 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300`}>
            <div className="relative z-10">
              <p className={`text-sm font-semibold ${featuredProducts[0].textColor} opacity-70 mb-2`}>
                {featuredProducts[0].category}
              </p>
              <h3 className={`text-2xl font-bold ${featuredProducts[0].textColor} mb-2 leading-tight`}>
                {featuredProducts[0].title}
              </h3>
              <h4 className={`text-xl ${featuredProducts[0].textColor} mb-4`}>
                {featuredProducts[0].subtitle}
              </h4>
              <p className={`text-lg font-medium ${featuredProducts[0].textColor} mb-6`}>
                {featuredProducts[0].price}
              </p>
              <Link href="/products"> <button className={`${featuredProducts[0].buttonColor} text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200`}>
                View More
              </button></Link>
            </div>
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-20">
  <img 
    src={featuredProducts[0].image} 
    alt="Featured Product" 
    className="w-32 h-32 object-contain" 
  />
</div>

          </div>

          {/* Large Product Card 2 */}
          <div className={`${featuredProducts[1].bgColor} rounded-3xl p-8 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300`}>
            <div className="relative z-10">
              <p className={`text-sm font-semibold ${featuredProducts[1].textColor} opacity-70 mb-2`}>
                {featuredProducts[1].category}
              </p>
              <h3 className={`text-2xl font-bold ${featuredProducts[1].textColor} mb-2 leading-tight`}>
                {featuredProducts[1].title}
              </h3>
              <h4 className={`text-xl ${featuredProducts[1].textColor} mb-4`}>
                {featuredProducts[1].subtitle}
              </h4>
              <p className={`text-lg font-medium ${featuredProducts[1].textColor} mb-6`}>
                {featuredProducts[1].price}
              </p>
            <Link href="/products">    <button className={`${featuredProducts[1].buttonColor} text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200`}>
                View More
              </button> </Link>
            </div>
           

              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-20">
  <img 
    src={featuredProducts[1].image} 
    alt="Featured Product" 
    className="w-32 h-32 object-contain" 
  />
</div>
          </div>

          {/* Large Product Card 3 */}
          <div className={`${featuredProducts[2].bgColor} rounded-3xl p-8 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300`}>
            <div className="relative z-10">
              <p className={`text-sm font-semibold ${featuredProducts[2].textColor} opacity-70 mb-2`}>
                {featuredProducts[2].category}
              </p>
              <h3 className={`text-2xl font-bold ${featuredProducts[2].textColor} mb-2 leading-tight`}>
                {featuredProducts[2].title}
              </h3>
              <h4 className={`text-xl ${featuredProducts[2].textColor} mb-4`}>
                {featuredProducts[2].subtitle}
              </h4>
              <p className={`text-lg font-medium ${featuredProducts[2].textColor} mb-6`}>
                {featuredProducts[2].price}
              </p>
             <Link href="/products"> <button className={`${featuredProducts[2].buttonColor} text-white px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200`}>
            View More
              </button></Link> 
            </div>
           
  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-20">
  <img 
    src={featuredProducts[2].image} 
    alt="Featured Product" 
    className="w-32 h-32 object-contain" 
  />
</div>

          </div>

          {/* Small Product Cards */}
          <div className={`${featuredProducts[3].bgColor} rounded-3xl p-6 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300`}>
            <div className="relative z-10">
              <p className={`text-xs font-semibold ${featuredProducts[3].textColor} opacity-70 mb-2`}>
                {featuredProducts[3].category}
              </p>
              <h3 className={`text-lg font-bold ${featuredProducts[3].textColor} mb-2 leading-tight`}>
                {featuredProducts[3].title}
              </h3>
              <p className={`text-sm font-medium ${featuredProducts[3].textColor} mb-4`}>
                {featuredProducts[3].price}
              </p>
                 <Link href="/products">  <button className={`${featuredProducts[3].buttonColor} text-white px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200`}>
                View More
              </button> </Link>
            </div>
          

            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-20">
  <img 
    src={featuredProducts[3].image} 
    alt="Featured Product" 
    className="w-32 h-32 object-contain" 
  />
</div>
          </div>

          <div className={`${featuredProducts[4].bgColor} rounded-3xl p-6 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300`}>
            <div className="relative z-10">
              <p className={`text-xs font-semibold ${featuredProducts[4].textColor} opacity-70 mb-2`}>
                {featuredProducts[4].category}
              </p>
              <h3 className={`text-lg font-bold ${featuredProducts[4].textColor} mb-2 leading-tight`}>
                {featuredProducts[4].title}
              </h3>
              <p className={`text-sm font-medium ${featuredProducts[4].textColor} mb-4`}>
                {featuredProducts[4].price}
              </p>
                <Link href="/products">   <button className={`${featuredProducts[4].buttonColor} text-white px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200`}>
                View More 
              </button> </Link>
            </div>
          


<div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-20">
  <img 
    src={featuredProducts[4].image} 
    alt="Featured Product" 
    className="w-32 h-32 object-contain" 
  />
</div>

          </div>

          <div className={`${featuredProducts[5].bgColor} rounded-3xl p-6 relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform duration-300`}>
            <div className="relative z-10">
              <p className={`text-xs font-semibold ${featuredProducts[5].textColor} opacity-70 mb-2`}>
                {featuredProducts[5].category}
              </p>
              <h3 className={`text-lg font-bold ${featuredProducts[5].textColor} mb-2 leading-tight`}>
                {featuredProducts[5].title}
              </h3>
              <h4 className={`text-sm ${featuredProducts[5].textColor} mb-2`}>
                {featuredProducts[5].subtitle}
              </h4>
              <p className={`text-sm font-medium ${featuredProducts[5].textColor} mb-4`}>
                {featuredProducts[5].price}
              </p>
              <Link href="/products">     <button className={`${featuredProducts[5].buttonColor} text-white px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200`}>
              View More
              </button> </Link>
            </div>
           
<div className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-20">
  <img 
    src={featuredProducts[5].image} 
    alt="Featured Product" 
    className="w-32 h-32 object-contain" 
  />
</div>

          </div>
        </div>

      
      </div>
    </section>
  );
}