'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function TestimonialsSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      position: 'CEO, TechCorp Solutions',
      company: 'Mumbai, India',
      rating: 5,
      text: 'IT Services India transformed our entire digital infrastructure. Their team delivered an exceptional e-commerce platform that increased our online sales by 300%. The attention to detail and technical expertise is outstanding.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Indian%20business%20executive%20in%20formal%20suit%2C%20corporate%20headshot%20photo%2C%20confident%20smile%2C%20modern%20office%20background%2C%20CEO%20portrait%20style%2C%20professional%20lighting&width=150&height=150&seq=testimonial-1&orientation=squarish'
    },
    {
      name: 'Priya Sharma',
      position: 'Marketing Director, Digital Ventures',
      company: 'Delhi, India',
      rating: 5,
      text: 'The mobile app they developed for us has been a game-changer. User engagement increased by 250% and the app store ratings are consistently above 4.8 stars. Highly recommend their services!',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Indian%20businesswoman%20in%20formal%20business%20attire%2C%20marketing%20director%20headshot%2C%20confident%20professional%20smile%2C%20contemporary%20office%20setting%2C%20executive%20portrait%20style&width=150&height=150&seq=testimonial-2&orientation=squarish'
    },
    {
      name: 'Amit Patel',
      position: 'Founder, StartupHub',
      company: 'Bangalore, India',
      rating: 5,
      text: 'From concept to launch, IT Services India guided us through every step. Their full-stack development team built our SaaS platform with amazing scalability. We now serve over 10,000 users seamlessly.',
      image: 'https://readdy.ai/api/search-image?query=Young%20Indian%20entrepreneur%20and%20startup%20founder%2C%20casual%20professional%20attire%2C%20friendly%20confident%20expression%2C%20modern%20startup%20office%20background%2C%20tech%20industry%20professional&width=150&height=150&seq=testimonial-3&orientation=squarish'
    },
    {
      name: 'Sneha Reddy',
      position: 'Operations Manager, RetailMax',
      company: 'Hyderabad, India',
      rating: 5,
      text: 'Their digital marketing strategies doubled our online presence within 6 months. The ROI on our digital campaigns improved by 400%. Professional, reliable, and results-driven team.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Indian%20woman%20operations%20manager%2C%20business%20formal%20dress%2C%20warm%20professional%20smile%2C%20corporate%20office%20environment%2C%20management%20team%20portrait%20style&width=150&height=150&seq=testimonial-4&orientation=squarish'
    },
    {
      name: 'Vikram Singh',
      position: 'CTO, FinTech Plus',
      company: 'Pune, India',
      rating: 5,
      text: 'Security and compliance were critical for our fintech application. IT Services India delivered a robust, secure platform that passed all regulatory audits. Their expertise in financial technology is impressive.',
      image: 'https://readdy.ai/api/search-image?query=Indian%20technology%20executive%20and%20CTO%2C%20professional%20business%20suit%2C%20confident%20tech%20leader%20expression%2C%20modern%20technology%20office%20background%2C%20corporate%20technology%20portrait&width=150&height=150&seq=testimonial-5&orientation=squarish'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Client Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            What Our Clients
            <span className="block text-blue-600">Say About Us</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don&rsquo;t take our word for it. Here&rsquo;s what our satisfied clients have to say about 
            our services and the results we&rsquo;ve delivered for their businesses.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 text-center">
            {/* Stars */}
            <div className="flex justify-center mb-6">
              {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                <i key={i} className="ri-star-fill text-yellow-400 text-2xl"></i>
              ))}
            </div>

            {/* Quote */}
          <blockquote className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 italic">
  &ldquo;{testimonials[activeTestimonial].text}&rdquo;
</blockquote>


            {/* Client Info */}
            <div className="flex items-center justify-center">
           <Image
  src={testimonials[activeTestimonial].image}
  alt={testimonials[activeTestimonial].name}
  width={64}
  height={64}
  className="rounded-full object-cover mr-4"
/>

              <div className="text-left">
                <div className="font-bold text-gray-900 text-lg">
                  {testimonials[activeTestimonial].name}
                </div>
                <div className="text-gray-600">
                  {testimonials[activeTestimonial].position}
                </div>
                <div className="text-blue-600 text-sm">
                  {testimonials[activeTestimonial].company}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Navigation */}
        <div className="flex justify-center space-x-4 mb-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeTestimonial 
                  ? 'bg-blue-600 w-8' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Client Logos Grid */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Trusted by Leading Companies</h3>
            <p className="text-gray-600">
              We&apos;re proud to work with innovative companies across various industries
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {[
              'TechCorp Solutions',
              'Digital Ventures',
              'StartupHub',
              'RetailMax',
              'FinTech Plus',
              'InnovateNow'
            ].map((company, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-gray-500 font-bold text-sm">
                    {company.split(' ').map(word => word[0]).join('')}
                  </span>
                </div>
                <div className="text-xs text-gray-500 font-medium">{company}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories Stats */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-green-50 rounded-2xl">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-line-chart-line text-white text-2xl"></i>
            </div>
            <div className="text-3xl font-bold text-green-600 mb-2">300%</div>
            <div className="text-gray-700 font-medium">Average Sales Increase</div>
          </div>

          <div className="text-center p-6 bg-blue-50 rounded-2xl">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-user-heart-line text-white text-2xl"></i>
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-2">99%</div>
            <div className="text-gray-700 font-medium">Client Satisfaction Rate</div>
          </div>

          <div className="text-center p-6 bg-purple-50 rounded-2xl">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-trophy-line text-white text-2xl"></i>
            </div>
            <div className="text-3xl font-bold text-purple-600 mb-2">150+</div>
            <div className="text-gray-700 font-medium">Success Stories</div>
          </div>
        </div>
      </div>
    </section>
  );
}