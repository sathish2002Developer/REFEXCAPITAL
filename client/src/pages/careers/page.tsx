import { useEffect } from 'react';
import { Header, MenuProvider } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import Sidebar from '../home/components/Sidebar';

const Careers = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <MenuProvider>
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
          <h1 className="relative text-5xl font-light text-white tracking-wider">CAREERS</h1>
        </section>

        {/* Content */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h5 className="text-xl text-gray-800 leading-relaxed">
                <strong>Do you have the inclination and skills to work in a high octane environment? Then please send your resume to{' '}
                <a href="mailto:info@refexcapital.com" className="text-teal-500 hover:text-orange-500 transition-colors">
                  info@refexcapital.com
                </a>
                </strong>
              </h5>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </MenuProvider>
  );
};

export default Careers;
