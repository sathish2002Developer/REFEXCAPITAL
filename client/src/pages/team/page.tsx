
import { useEffect, useState } from 'react';
import { Header, MenuProvider } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import Sidebar from '../home/components/Sidebar';

const teamMembers = [
  {
    name: 'Anil Jain',
    role: 'Managing Director',
    image: 'https://refexcapital.com/images/team/aniljain.jpg',
    linkedin: 'https://www.linkedin.com/in/anil-jain-57864343/',
    bio: [
      'Founded Refex Group in 2002 and has built a portfolio of <b>0.5GW of Solar PV</b> installations across the country. In 2008, he embarked on an exciting journey to develop solar as sustainable energy source, and provide eco-friendly power alternatives in India, Built a chain of around <b>120 Dealers</b> and distributor network across the country for Refrigerant Gas Business.',
      'In his Personal capacity, he has been nurturing start ups and mentoring them towards growth and started an Incubation Centre in Chennai. He has invested in <b>20+ Start-ups</b> through AJ Ventures with names such as Orbo.ai, ilovediamonds, Detect Technologies, Easypolicy.com, which is started by Ex Promoter of Policybazaar.com, Mobile and Data Telemetry company, Sun Telematics, Fintech, AI, IOT, Manufacturing and Pharma tech companies, etc.,',
      'He is also the Secretary General of Jain International Trade Organization (JITO), and is instrumental in setting up the Angel investment & Incubation centre of JITO Pan India. He has graduated from Loyola College, Chennai.'
    ]
  },
  {
    name: 'Dinesh Agarwal',
    role: 'Partner',
    image: 'https://refexcapital.com/images/team/dinesh-agarwal.jpg',
    linkedin: 'https://www.linkedin.com/in/dinesh-agarwal-b561a714/',
    bio: [
      'CA with 15+ experience in Corporate Finance including concept to commissioning of 400 MW of ground mounted and distributed solar projects. Prior work experience in business process consulting with large corporates like Aircel, Uninor, Ashai Glass, Caparo Maruti etc.'
    ]
  },
  {
    name: 'Sakshi Bhuwania',
    role: 'Investment Manager',
    image: 'https://refexcapital.com/images/sakshi-bhuwania.jpg',
    linkedin: 'https://www.linkedin.com/in/sakshi-bhuwania/',
    bio: [
      'Sakshi Bhuwania is a seasoned investment professional with expertise in sustainable energy, strategic planning, and financing. Currently working at Refex Capital, she has honed her skills in investment selection and management. Previously, Sakshi held roles in business development, credit analysis, and operations across various sectors, including cleantech and financial services. With a background in project management and strategic planning, she has successfully led high-impact projects, secured capital funding, and fostered banking partnerships in the renewable energy sector.'
    ]
  },
  {
    name: 'Rahul Kashetty',
    role: 'Investment Manager',
    image: 'https://refexcapital.com/images/rahul-kashetty.jpg',
    linkedin: 'https://www.linkedin.com/in/rahul-kashetty-410a8518b',
    bio: [
      'Rahul Kashetty is a Chartered Accountant with deep expertise in asset leasing, financial modeling, and strategic partnerships. With a strong background in tax structuring, financial statement analysis, and managing portfolio companies, he has demonstrated success in driving financial processes and securing investments. Rahul\'s experience spans several years in financial analysis, operations management, and direct taxation, making him an asset in optimizing business growth and delivering strategic insights for financial decision-making.'
    ]
  }
];

const Team = () => {
  const [selectedMember, setSelectedMember] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCardClick = (index: number) => {
    setSelectedMember(index);
  };

  const handlePrev = () => {
    if (selectedMember !== null) {
      setSelectedMember(selectedMember === 0 ? teamMembers.length - 1 : selectedMember - 1);
    }
  };

  const handleNext = () => {
    if (selectedMember !== null) {
      setSelectedMember(selectedMember === teamMembers.length - 1 ? 0 : selectedMember + 1);
    }
  };

  const handleClose = () => {
    setSelectedMember(null);
  };

  const handleImageError = (index: number) => {
    setImageErrors(prev => new Set(prev).add(index));
  };

  const getFallbackImage = (name: string) => {
    return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect width='400' height='400' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' font-family='Arial' font-size='24' fill='%236b7280' text-anchor='middle' dy='.3em'%3E${encodeURIComponent(name)}%3C/text%3E%3C/svg%3E`;
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Sidebar />
      
      {/* Hero Banner */}
      <section className="relative h-[200px] flex items-center justify-center overflow-hidden mt-[72px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(	https://refexcapital.com/images/banner/team-banner.jpg)' }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <h1 className="relative text-4xl font-light text-white tracking-[0.3em]">TEAM</h1>
      </section>

      {/* Team Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Section Title */}
            <div className="text-center mb-8 relative">
              <div className="flex items-center justify-center">
                <div className="flex-1 h-px bg-gray-300"></div>
                <span className="px-6 text-sm tracking-[0.2em] text-gray-600 uppercase">Investment Team</span>
                <div className="flex-1 h-px bg-gray-300"></div>
              </div>
            </div>

            {/* Navigation Buttons - Only show when detail view is active */}
            {selectedMember !== null && (
              <div className="flex justify-end gap-2 mb-6">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full bg-[#F26522] hover:bg-[#e05a1a] text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Previous member"
                >
                  <i className="ri-arrow-left-s-line text-xl"></i>
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full bg-[#F26522] hover:bg-[#e05a1a] text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Next member"
                >
                  <i className="ri-arrow-right-s-line text-xl"></i>
                </button>
                <button
                  onClick={handleClose}
                  className="w-10 h-10 rounded-full bg-[#F26522] hover:bg-[#e05a1a] text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Close details"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
            )}

            {/* Detail View */}
            {selectedMember !== null && (
              <div className="mb-12 animate-fadeIn">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="md:w-1/3">
                    <img 
                      src={imageErrors.has(selectedMember) ? getFallbackImage(teamMembers[selectedMember].name) : teamMembers[selectedMember].image}
                      alt={teamMembers[selectedMember].name}
                      className="w-full object-cover"
                      onError={() => handleImageError(selectedMember)}
                    />
                  </div>
                  <div className="md:w-2/3">
                    <div className="flex items-center gap-4 mb-4">
                      <div>
                        <h4 className="text-2xl font-semibold text-gray-800">{teamMembers[selectedMember]?.name}</h4>
                        <p className="text-gray-500">{teamMembers[selectedMember]?.role}</p>
                      </div>
                      {teamMembers[selectedMember]?.linkedin && (
                        <a 
                          href={teamMembers[selectedMember].linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 border border-gray-300 rounded flex items-center justify-center text-[#0077B5] hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5] transition-all cursor-pointer"
                          aria-label="LinkedIn profile"
                        >
                          <i className="ri-linkedin-fill text-lg"></i>
                        </a>
                      )}
                    </div>
                    <div className="w-32 h-1 bg-gradient-to-r from-[#3884a9] via-[#6cb661] to-[#e17a33] mb-6"></div>
                    <div className="text-gray-600 leading-relaxed space-y-4">
                      {teamMembers[selectedMember]?.bio.map((paragraph, idx) => (
                        <p key={idx} dangerouslySetInnerHTML={{ __html: paragraph }}></p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Team Grid - Hide when detail view is active */}
            {selectedMember === null && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {teamMembers.map((member, index) => (
                  <div key={index} className="bg-white border border-gray-200 overflow-hidden">
                    <div 
                      className="cursor-pointer"
                      onClick={() => handleCardClick(index)}
                      role="button"
                      tabIndex={0}
                      onKeyPress={(e) => e.key === 'Enter' && handleCardClick(index)}
                    >
                      <img 
                        src={imageErrors.has(index) ? getFallbackImage(member.name) : member.image}
                        alt={member.name}
                        className="w-full h-[350px] object-cover object-top hover:opacity-90 transition-opacity"
                        onError={() => handleImageError(index)}
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between">
                      <div 
                        className="cursor-pointer"
                        onClick={() => handleCardClick(index)}
                        role="button"
                        tabIndex={0}
                        onKeyPress={(e) => e.key === 'Enter' && handleCardClick(index)}
                      >
                        <h4 className="text-lg font-semibold text-gray-800 hover:text-[#F26522] transition-colors">{member.name}</h4>
                        <p className="text-gray-500 text-sm">{member.role}</p>
                      </div>
                      {member.linkedin && (
                        <a 
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 border border-gray-300 rounded flex items-center justify-center text-[#0077B5] hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5] transition-all cursor-pointer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label="LinkedIn profile"
                        >
                          <i className="ri-linkedin-fill text-lg"></i>
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default function TeamPage() {
  return (
    <MenuProvider>
      <Team />
    </MenuProvider>
  );
}
