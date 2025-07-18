'use client';

export default function ContactInfo() {
  return (
    <section className="py-20 bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-12">
            <span className="bg-blue-600/20 text-blue-200 px-6 py-3 rounded-full text-sm font-medium border border-blue-400/30">
              🌐 Connect with Us
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            More Ways to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400"> Reach Us</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            We&apos;re here to assist you through multiple channels. Choose the one that works best for you.
          </p>
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <i className="ri-time-line text-white text-xl"></i>
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold">Office Hours</h3>
                  <p className="text-gray-300">Monday - Saturday: 10:00 AM - 7:00 PM IST</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                  <i className="ri-twitter-line text-white text-xl"></i>
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold">Twitter</h3>
                  <a href="" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                    @BMT
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <i className="ri-linkedin-line text-white text-xl"></i>
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold">LinkedIn</h3>
                  <a href="https://linkedin.com/company/itservicesindia" className="text-gray-300 hover:text-blue-400 transition-colors duration-200">
                 BMT
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                  <i className="ri-phone-line text-white text-xl"></i>
                </div>
                <div className="text-left">
                  <h3 className="text-lg font-semibold">Phone</h3>
                  <p className="text-gray-300">+91 90733 00008</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}