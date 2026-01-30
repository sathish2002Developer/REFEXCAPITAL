import { useEffect, useState } from 'react';
import { Header, MenuProvider } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import Sidebar from '../home/components/Sidebar';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Sidebar />
      
      {/* Hero Banner */}
      <section className="relative h-80 flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://refexcapital.com/images/banner/about-us-banner.jpg)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/60 via-green-900/60 to-orange-900/60"></div>
        </div>
        <h1 className="relative text-5xl font-light text-white tracking-wider">CONTACT US</h1>
      </section>

      {/* Contact Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-16">
              <div>
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 flex items-center justify-center text-orange-500">
                    <i className="ri-map-pin-line text-3xl"></i>
                  </div>
                </div>
                <h6 className="font-semibold text-gray-800 mb-2">VISIT OUR OFFICE</h6>
                <p className="text-gray-600 text-sm">
                  Bascon Futura SV IT Park,<br />
                  Venkatanarayana Road,<br />
                  T Nagar, Chennai – 600017
                </p>
              </div>
              <div>
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 flex items-center justify-center text-orange-500">
                    <i className="ri-phone-line text-3xl"></i>
                  </div>
                </div>
                <h6 className="font-semibold text-gray-800 mb-2">LET'S TALK</h6>
                <p className="text-gray-600 text-sm">(+91) 44 4340 5950</p>
              </div>
              <div>
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 flex items-center justify-center text-orange-500">
                    <i className="ri-mail-line text-3xl"></i>
                  </div>
                </div>
                <h6 className="font-semibold text-gray-800 mb-2">E-MAIL US</h6>
                <p className="text-gray-600 text-sm">info[at]refexcapital.com</p>
              </div>
            </div>

            {/* Map and Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6423794866173!2d80.2547943148229!3d13.058420690799!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52663fd39490e9%3A0x92efb528704eb483!2sPrince%20Centre%2C%20Anna%20Salai%2C%20Thousand%20Lights%20East%2C%20Thousand%20Lights%2C%20Chennai%2C%20Tamil%20Nadu%20600006!5e0!3m2!1sen!2sin!4v1644215603127!5m2!1sen!2sin"
                  width="100%"
                  height="340"
                  loading="lazy"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>
              <div>
                <h5 className="text-xl font-semibold text-gray-800 mb-6">Please drop your queries here</h5>
                {submitted && (
                  <div className="mb-4 p-4 bg-green-100 text-green-700 rounded">
                    Thank you for your message! We will get back to you soon.
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">NAME</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">EMAIL</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">PHONE</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">MESSAGE</label>
                    <textarea
                      required
                      rows={4}
                      maxLength={500}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-teal-500 resize-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-teal-500 to-green-500 text-white rounded hover:from-teal-600 hover:to-green-600 transition-all duration-300 cursor-pointer whitespace-nowrap"
                  >
                    Send
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default function ContactUsPage() {
  return (
    <MenuProvider>
      <ContactUs />
    </MenuProvider>
  );
};
