'use client';

export default function ContactMap() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-100 to-gray-200">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-12">
            <span className="bg-blue-600/20  px-6 py-3 rounded-full text-sm font-medium border border-blue-400/30">
               Our Location
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            Visit Us in
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Noida</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Our office is located at C-123, Sector 63, Noida, India. Drop by to discuss your next project or explore our location below.
          </p>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.666672608409!2d77.37413531508245!3d28.581195982435654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5a1b2c7c4b7%3A0x4c6b8b8f7b6a8b7b!2sC-123%2C%20Sector%2063%2C%20Noida%2C%20Uttar%20Pradesh%20201301%2C%20India!5e0!3m2!1sen!2sus!4v1697051234567!5m2!1sen!2sus"
              width="100%"
              height="450"
              style={{ border: 0 }}
         allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-lg"
            ></iframe>
            <div className="mt-8 text-gray-600">
              <p className="text-lg font-semibold">C-123, Sector 63, Noida, Uttar Pradesh 201301, India</p>
              <p className="text-sm">Conveniently located in the heart of Noida's tech hub.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}