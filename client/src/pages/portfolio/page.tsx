import { useEffect, useState } from 'react';
import { Header, MenuProvider } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import Sidebar from '../home/components/Sidebar';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const portfolioItems = [
    { logo: 'https://refexcapital.com/images/portfolio/detect-technologies.png', name: 'DeTect Technologies', category: 'existing', desc: 'Industrial IOT startup developing intelligent asset monitoring and inspection solutions' },
    { logo: 'https://refexcapital.com/images/portfolio/orbo.png', name: 'Orbo.AI', category: 'existing', desc: 'Visual enhancement stack startup harnessing computer vision and deep learning' },
    { logo: 'https://refexcapital.com/images/portfolio/intugine_logo.png', name: 'Intugine', category: 'existing', desc: 'Logistics technology company providing real-time tracking and supply chain optimization' },
    { logo: 'https://refexcapital.com/images/portfolio/niki.png', name: 'Niki.ai', category: 'existing', desc: 'Conversational commerce platform for Bharat impacting lives of 500 Mn internet users' },
    { logo: 'https://refexcapital.com/images/portfolio/otomagnetics.png', name: 'Otomagnetics', category: 'existing', desc: 'Developing non-invasive drug delivery methods using proprietary magnetic injection system' },
    { logo: 'https://refexcapital.com/images/portfolio/chalo.jpg', name: 'Chalo', category: 'exited', desc: 'Transport tech start up that makes public transport smart and easy' },
    { logo: 'https://refexcapital.com/images/portfolio/toch.png', name: 'Toch', category: 'existing', desc: 'Solving metadata tagging problem for the media industry using proprietary AI platform' },
    { logo: 'https://refexcapital.com/images/portfolio/dnanano.png', name: 'Nanolife', category: 'existing', desc: 'Developing ayurvedic products using nanotechnology to treat life threatening disease' },
    { logo: 'https://refexcapital.com/images/portfolio/s3vascular.jpg', name: 'S3V Vascular', category: 'existing', desc: 'Manufacturer of life-saving medical devices' },
    { logo: 'https://refexcapital.com/images/portfolio/blu_smart.png', name: 'Blu Smart', category: 'existing', desc: "India's all electric ride-hailing platform" },
    { logo: 'https://refexcapital.com/images/portfolio/rage-coffee.png', name: 'Rage Coffee', category: 'existing', desc: 'Instant coffee infused with vitamins and plant based cognitive enhancers' },
    { logo: 'https://refexcapital.com/images/portfolio/mentis.png', name: 'Mentis', category: 'existing', desc: 'Pioneer in the field of information lifecycle management for sensitive data' },
    { logo: 'https://refexcapital.com/images/portfolio/easypolicy.png', name: 'Easy Policy', category: 'existing', desc: 'Online platform for comparing and selling insurance policies' },
    { logo: 'https://refexcapital.com/images/portfolio/fibsol.png', name: 'FIB-SOL', category: 'existing', desc: 'Developer of novel, patented, nanofiber based carrier for efficient delivery' },
    { logo: 'https://refexcapital.com/images/portfolio/fabheads.png', name: 'Fabheads', category: 'existing', desc: 'State-of-the-art 3-D printing technology for composites part manufacturing' },
    { logo: 'https://refexcapital.com/images/portfolio/ilovediamonds.png', name: 'I Love Diamonds', category: 'existing', desc: 'Omnichannel retailer of custom designed lightweight diamond jewellery' },
    { logo: 'https://refexcapital.com/images/portfolio/sun-telematics.png', name: 'Sun Telematics', category: 'existing', desc: 'Transport management platform aggregating supplies in unorganised transport sector' },
    { logo: 'https://refexcapital.com/images/portfolio/overfresh.png', name: 'Ovenfresh', category: 'existing', desc: 'Re-inventing the corner bakery using technology-led omnichannel model' },
    { logo: 'https://refexcapital.com/images/portfolio/artway.png', name: 'Artwaley', category: 'existing', desc: 'Online marketplace for buying and selling artwork' },
    { logo: 'https://refexcapital.com/images/portfolio/kyoor.png', name: 'Kyvor', category: 'existing', desc: 'Precision diagnosis and genome intelligence company for cancer treatment' },
    { logo: 'https://refexcapital.com/images/portfolio/munoth-industries.jpg', name: 'Munoth Industries', category: 'exited', desc: "India's maiden Li-ion cell manufacturing unit" },
    { logo: 'https://refexcapital.com/images/portfolio/evenrank.jpg', name: 'EvenRank', category: 'exited', desc: 'Predictive outbound recruitment solutions using big data analytics' },
    { logo: 'https://refexcapital.com/images/portfolio/zealth.png', name: 'Zealth', category: 'exited', desc: 'Digital-first healthy food brand startup' },
    { logo: 'https://refexcapital.com/images/portfolio/happy-emi.png', name: 'Happy EMI', category: 'existing', desc: 'Next-gen consumer finance company providing instant financing at POS' },
    { logo: 'https://refexcapital.com/images/portfolio/wassup.jpg', name: 'Wassup', category: 'existing', desc: 'On-demand laundry service provider' },
    { logo: 'https://refexcapital.com/images/portfolio/trill.jpg', name: 'TrillBit', category: 'existing', desc: 'Simplifying IoT device setup and security using data over sound technology' },
  ];

  const filteredItems = filter === 'all' ? portfolioItems : portfolioItems.filter(item => item.category === filter);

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
          <h1 className="relative text-5xl font-light text-white tracking-wider">PORTFOLIO</h1>
        </section>

        {/* Filter Tabs */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex justify-center gap-8 mb-12">
              {['all', 'existing', 'exited'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`text-lg font-medium capitalize transition-all duration-300 pb-2 border-b-2 cursor-pointer ${
                    filter === tab
                      ? 'text-orange-500 border-orange-500'
                      : 'text-gray-600 border-transparent hover:text-gray-800'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-gray-200">
              {filteredItems.map((item, index) => (
                <div
                  key={index}
                  className="group relative border border-gray-200 p-8 flex items-center justify-center min-h-[180px] bg-white hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <img src={item.logo} alt={item.name} className="max-h-16 max-w-[180px] object-contain group-hover:opacity-0 transition-opacity duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500 via-green-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6">
                    <p className="text-white text-center text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </MenuProvider>
  );
};

export default Portfolio;
