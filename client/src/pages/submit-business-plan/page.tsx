import { useEffect, useState } from 'react';
import { Header, MenuProvider } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import Sidebar from '../home/components/Sidebar';

const SubmitBusinessPlan = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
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
        <h1 className="relative text-5xl font-light text-white tracking-wider">SUBMIT BUSINESS PLAN</h1>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2">
                <p className="text-gray-700 leading-relaxed text-lg mb-6">
                  A great presentation can change the tide! We would love to know more about what you and your team are working on.
                </p>
              </div>
              <div className="lg:col-span-3">
                <div className="bg-gray-50 p-8 rounded-lg">
                  {submitted && (
                    <div className="mb-4 p-4 bg-green-100 text-green-700 rounded">
                      Thank you for your submission! We will get back to you soon.
                    </div>
                  )}
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">NAME</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-teal-500"
                        />
                      </div>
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
                    </div>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">MISSION STATEMENT</label>
                      <textarea
                        required
                        rows={5}
                        maxLength={500}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-teal-500 resize-none"
                      ></textarea>
                    </div>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">PRESENTATION DOCUMENT</label>
                      <input
                        type="file"
                        className="w-full px-4 py-3 border border-gray-300 rounded bg-white"
                      />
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
        </div>
      </section>

      {/* Email Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h4 className="text-xl text-gray-800">
            <strong>Or mail your business plan to us at{' '}
            <a href="mailto:refexcapitalteam@refex.co.in" className="text-teal-500 hover:text-orange-500 transition-colors">
              refexcapitalteam@refex.co.in
            </a>
            </strong>
          </h4>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default function SubmitBusinessPlanPage() {
  return (
    <MenuProvider>
      <SubmitBusinessPlan />
    </MenuProvider>
  );
}
