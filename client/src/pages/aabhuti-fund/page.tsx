import { useEffect } from 'react';
import { Header, MenuProvider } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import Sidebar from '../home/components/Sidebar';

const AabhutiFund = () => {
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
            style={{
              backgroundImage: 'url(https://refexcapital.com/images/banner/aabhuti-fund.jpg)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/60 via-green-900/60 to-orange-900/60"></div>
          </div>
          <h1 className="relative text-5xl font-light text-white tracking-wider">AABHUTI FUND</h1>
        </section>

        {/* Info Boxes */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 text-center border border-gray-200">
                  <div className="flex justify-center mb-4">
                    <img src="https://refexcapital.com/images/investment.png" alt="Investment" className="h-12" />
                  </div>
                  <h5 className="font-semibold text-gray-800 mb-2">Name of AIF</h5>
                  <h6 className="text-gray-600 text-sm">Aabhuti Investment Fund Trust</h6>
                </div>
                <div className="bg-white p-6 text-center border border-gray-200">
                  <div className="flex justify-center mb-4">
                    <img src="https://refexcapital.com/images/investment-category.png" alt="Category" className="h-12" />
                  </div>
                  <h5 className="font-semibold text-gray-800 mb-2">Category of AIF(s)</h5>
                  <h6 className="text-gray-600 text-sm">Category II- Venture Capital Fund</h6>
                </div>
                <div className="bg-white p-6 text-center border border-gray-200">
                  <div className="flex justify-center mb-4">
                    <img src="https://refexcapital.com/images/registration.png" alt="Registration" className="h-12" />
                  </div>
                  <h5 className="font-semibold text-gray-800 mb-2">SEBI Registration No(s)</h5>
                  <h6 className="text-gray-600 text-sm">IN/AIF2/23-24/1446</h6>
                </div>
                <div className="bg-white p-6 text-center border border-gray-200">
                  <div className="flex justify-center mb-4">
                    <img src="https://refexcapital.com/images/fund-manager.png" alt="Fund Manager" className="h-12" />
                  </div>
                  <h5 className="font-semibold text-gray-800 mb-2">Name of Fund Manager</h5>
                  <h6 className="text-gray-600 text-sm">Aabhuti Special Situations Advisory LLP</h6>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Aabhuti */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                <div className="lg:col-span-2">
                  <img src="https://refexcapital.com/images/investnment-fund.jpg" alt="Investment Fund" className="w-full rounded-lg shadow-lg" />
                </div>
                <div className="lg:col-span-3">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Aabhuti is a SEBI-registered Alternative Investment Fund (AIF) with a mission to drive positive environmental impact through strategic investments in climate and sustainability technologies. Our focus is on identifying and supporting innovative startups and companies that are developing cutting-edge solutions to address the world's most pressing environmental challenges, including clean energy, sustainable agriculture, water conservation, and carbon reduction. By leveraging our expertise and network, we aim to foster growth in technologies that contribute to a more sustainable and resilient future while delivering strong financial returns for our investors.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sector Focus */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-semibold text-gray-800 mb-4 relative inline-block">
                  Sector Focus
                  <div className="h-1 w-24 bg-gradient-to-r from-teal-500 via-green-500 to-orange-500 mt-2 mx-auto"></div>
                </h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { icon: 'https://refexcapital.com/images/energy-new.png', name: 'Energy' },
                  { icon: 'https://refexcapital.com/images/food-land-use.png', name: 'Food & Land Use' },
                  { icon: 'https://refexcapital.com/images/transportation-mobility.png', name: 'Transportation & Mobility' },
                  { icon: 'https://refexcapital.com/images/built-environment.png', name: 'Built Environment' },
                  { icon: 'https://refexcapital.com/images/carbon-climate.png', name: 'Carbon & Climate Management' },
                  { icon: 'https://refexcapital.com/images/industrial.png', name: 'Industrial' },
                ].map((sector, index) => (
                  <div key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300 bg-white rounded-lg">
                    <div className="flex justify-center mb-4">
                      <img src={sector.icon} alt={sector.name} className="h-16" />
                    </div>
                    <h4 className="text-gray-800 font-semibold">{sector.name}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </MenuProvider>
  );
};

export default AabhutiFund;
