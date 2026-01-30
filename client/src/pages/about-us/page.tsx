import { useEffect } from 'react';
import { Header, MenuProvider } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import Sidebar from '../home/components/Sidebar';

const AboutUs = () => {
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
              backgroundImage: 'url(https://refexcapital.com/images/banner/about-us-banner.jpg)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/60 via-green-900/60 to-orange-900/60"></div>
          </div>
          <h1 className="relative text-5xl font-light text-white tracking-wider">ABOUT US</h1>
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
                  <h6 className="text-gray-600 text-sm">Refex Capital Trust</h6>
                </div>
                <div className="bg-white p-6 text-center border border-gray-200">
                  <div className="flex justify-center mb-4">
                    <img src="https://refexcapital.com/images/investment-category.png" alt="Category" className="h-12" />
                  </div>
                  <h5 className="font-semibold text-gray-800 mb-2">Category of AIF(s)</h5>
                  <h6 className="text-gray-600 text-sm">Category I- Venture Capital Fund</h6>
                </div>
                <div className="bg-white p-6 text-center border border-gray-200">
                  <div className="flex justify-center mb-4">
                    <img src="https://refexcapital.com/images/registration.png" alt="Registration" className="h-12" />
                  </div>
                  <h5 className="font-semibold text-gray-800 mb-2">SEBI Registration No(s)</h5>
                  <h6 className="text-gray-600 text-sm">IN/AIF1/19-20/0685</h6>
                </div>
                <div className="bg-white p-6 text-center border border-gray-200">
                  <div className="flex justify-center mb-4">
                    <img src="https://refexcapital.com/images/fund-manager.png" alt="Fund Manager" className="h-12" />
                  </div>
                  <h5 className="font-semibold text-gray-800 mb-2">Name of Fund Manager</h5>
                  <h6 className="text-gray-600 text-sm">Refex Capital Advisors LLP</h6>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Foundation Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                <div className="lg:col-span-2">
                  <img src="https://refexcapital.com/images/journey-new.jpg" alt="Journey" className="w-full rounded-lg shadow-lg" />
                </div>
                <div className="lg:col-span-3">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Our foundation is based upon our belief that India is capable of building a next tech giant in the coming years. This belief has made us to set up Refex Capital Fund to look for trailblazing founders who are using technology to develop new product or services, and, thereby, challenging the status quo or developing a new market altogether.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-32 h-32 border-2 border-gray-300 transform rotate-12"></div>
            <div className="absolute bottom-20 right-10 w-24 h-24 border-2 border-gray-300 transform -rotate-12"></div>
            <div className="absolute top-1/2 right-1/4 w-16 h-16 border-2 border-gray-300 transform rotate-45"></div>
          </div>
          
          <div className="container mx-auto px-4 relative">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                {/* Timeline - Left Side */}
                <div className="lg:col-span-2">
                  <div className="relative pl-8">
                    {/* Vertical Line */}
                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-400 via-teal-400 to-green-400"></div>
                    
                    <div className="space-y-8">
                      {[
                        { year: '2002', text: 'Our Journey Starts-Pioneers of canned refrigerant gases-Refex Industries founded.' },
                        { year: '2007', text: 'Made our way to getting listed-Official listing of the Refex Industries' },
                        { year: '2008', text: 'Our step towards a sustainable future-Inception of the Refex Energy' },
                        { year: '2016', text: 'Initiation of investments in start ups-Setting up of AJ Ventures and Investments- Family Office of Mr.Anil Jain' },
                        { year: '2018', text: "Making solar a way of life-Acquisition of Sun Edison India's Assets" },
                        { year: '2019', text: 'AJ Ventures & Investments evolved into SEBI Registered Cat 1 AIF-Refex Capital Fund' },
                        { year: '2020', text: 'Our step towards engaging with start-ups at ideation stage-AJ Incubation Forum Founded' },
                      ].map((item, index) => (
                        <div key={index} className="relative">
                          {/* Timeline Dot */}
                          <div className="absolute -left-10 top-2 w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
                          
                          <div className="bg-white p-4 rounded-lg shadow-md border-l-4 border-orange-500">
                            <h6 className="text-orange-600 font-bold text-sm mb-2">{item.year}</h6>
                            <h3 className="text-gray-800 font-medium text-sm leading-relaxed">{item.text}</h3>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Story Content - Right Side */}
                <div className="lg:col-span-3 flex items-start">
                  <div className="pt-12">
                    <div className="mb-8">
                      <h4 className="text-4xl font-bold text-gray-800 mb-3">Our Story</h4>
                      <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-teal-500"></div>
                    </div>
                    
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                      <p className="text-lg">
                        Our journey began in the year 2002, when our dynamic founder Mr. Anil Jain explored the refrigerant gases sector and identified an opportunity for innovation by developing canned refrigerant gases which caused a disruption in the industry hence resulting in revolutionising the sector. From then on the Refex Group has successfully navigated across industry verticals like coal ash handling, solar energy.
                      </p>
                      <p className="text-lg">
                        Our vision to support innovative ideas for technological progress has resulted in the founding of the Refex Capital Fund. The Refex Capital Fund has invested in versatile start-ups in sectors like AI, Healthtech, Cleantech, Consumer, etc.
                      </p>
                      <p className="text-lg">
                        In view to be of further support to the start-ups at the ground level, the AJ Incubation Forum- a Technology Business Incubator with focus on healthcare was initiated in the month of February 2020.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sector Focus */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-semibold text-gray-800 mb-4 relative inline-block">
                  Sector Focus
                  <div className="h-1 w-24 bg-gradient-to-r from-teal-500 via-green-500 to-orange-500 mt-2 mx-auto"></div>
                </h4>
                <p className="text-gray-600 mt-6 text-lg">
                  We are sector agnostic and our investment portfolio traverses across sectors like,
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  { icon: 'https://refexcapital.com/images/health-tech.png', name: 'Health Tech' },
                  { icon: 'https://refexcapital.com/images/consumer-internet.png', name: 'Consumer' },
                  { icon: 'https://refexcapital.com/images/energy.png', name: 'Clean Tech' },
                  { icon: 'https://refexcapital.com/images/enterprise.png', name: 'Enterprise Tech' },
                  { icon: 'https://refexcapital.com/images/finance-tech.png', name: 'Fin Tech' },
                  { icon: 'https://refexcapital.com/images/deeptech.png', name: 'Deep Tech' },
                ].map((sector, index) => (
                  <div key={index} className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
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

        {/* Our Approach */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-semibold text-gray-800 mb-4 relative inline-block">
                  Our Approach
                  <div className="h-1 w-24 bg-gradient-to-r from-teal-500 via-green-500 to-orange-500 mt-2 mx-auto"></div>
                </h4>
              </div>
              <div className="space-y-8 text-gray-700">
                <div>
                  <h5 className="text-xl font-bold text-gray-800 mb-3">Investment Strategy</h5>
                  <p className="leading-relaxed">
                    We adopt sector agnostic approach and focus on startups serving consumer and enterprise customers.
                  </p>
                </div>
                <div>
                  <h5 className="text-xl font-bold text-gray-800 mb-3">When to approach us?</h5>
                  <p className="leading-relaxed">
                    We like to know your story early on, ideally well before you are ready to raise the capital. However, we invest in early-stages between pre-seed to series A when you have established product market fit and have acquired initial paying customers.
                  </p>
                </div>
                <div>
                  <h5 className="text-xl font-bold text-gray-800 mb-3">What we look for?</h5>
                  <p className="leading-relaxed mb-3">
                    Our mandate is to invest in Indian companies building products/services for the Indian market and have a potential to scale globally. We like businesses that are differentiating themselves with a defensible moat over the long term and have clear visibility on breakeven. We look for the following elements in a start-up:
                  </p>
                  <ul className="space-y-2 ml-6">
                    <li className="flex items-start gap-2">
                      <span className="text-teal-500 mt-1">—</span>
                      <span>Attractiveness of opportunity & addressable market</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-500 mt-1">—</span>
                      <span>Founding team with passion, perseverance, relevant experience, and deep insight into the market.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-teal-500 mt-1">—</span>
                      <span>Use of technology to create an economic moat.</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h5 className="text-xl font-bold text-gray-800 mb-3">How much do we invest? Are we open to co-invest with other investors?</h5>
                  <p className="leading-relaxed">
                    We can invest up to $ 1mn in each start-up but our sweet spot is $500 K. We support our portfolio companies in follow on investment rounds as well. We invest on our own but also co-invest with other investors.
                  </p>
                </div>
                <div>
                  <h5 className="text-xl font-bold text-gray-800 mb-3">Other than capital, what do we offer?</h5>
                  <p className="leading-relaxed">
                    Apart from the capital, we provide strategic and operational support to our portfolio companies. We help them in idea and market validation, customer or partner acquisition, and business model refinement.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </MenuProvider>
  );
};

export default AboutUs;
