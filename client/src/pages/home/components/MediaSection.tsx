
import Slider from 'react-slick';

const newsItems = [
  {
    id: 1,
    image: 'https://refexcapital.com/images/chaloapp-insta.webp',
    title: 'Tap or scan: This startup wants to make your bus ride safe with contactless ticketing',
    date: 'May 07, 2020',
    link: 'https://economictimes.indiatimes.com/small-biz/startups/features/tap-or-scan-this-startup-wants-to-make-your-bus-ride-safe-with-contactless-ticketing/articleshow/75596503.cms'
  },
  {
    id: 2,
    image: 'https://refexcapital.com/images/money.webp',
    title: 'Toch raises over $400,000 in pre-Series A bridge funding round',
    date: 'Apr 18, 2020',
    link: 'https://economictimes.indiatimes.com/small-biz/startups/newsbuzz/toch-raises-over-400000-in-pre-series-a-bridge-funding-round/articleshow/75220263.cms'
  },
  {
    id: 3,
    image: 'https://refexcapital.com/images/orbo-news.jpg',
    title: 'Orbo.ai Acquires US-based Gemia To Enhance Facial Recognition Stack',
    date: 'Apr 20, 2020',
    link: 'https://inc42.com/buzz/orbo-ai-acquires-us-based-gemia-to-enhance-facial-recognition-stack/'
  },
  {
    id: 4,
    image: 'https://refexcapital.com/images/intugine-technologies.jpg',
    title: 'Coronavirus: Startup Intugine Technologies helping states track quarantine zones',
    date: 'Apr 06, 2020',
    link: 'https://yourstory.com/2020/04/coronavirus-startup-intugine-technologies-helping-'
  },
  {
    id: 5,
    image: 'https://refexcapital.com/images/blusmart-news.jpg',
    title: 'Electric ride-hailing platform BluSmart raises $7M from multiple investors',
    date: 'Sep 7, 2020',
    link: 'https://yourstory.com/2020/09/funding-alert-electric-vehicle-ride-hailing-platform-blusmart'
  },
  {
    id: 6,
    image: 'https://refexcapital.com/images/niki-raises-investment-from-evmc.png',
    title: 'Bengaluru-based commerce startup Niki.ai raises investment from EMVC, existing investors',
    date: 'Nov 14, 2019',
    link: 'https://yourstory.com/2019/11/funding-alert-bengaluru-commerce-startup-niki-emvc'
  }
];

export function MediaSection() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <section className="pt-5 pb-5 bg-gray-50 ">
      <div className="container mx-auto px-4 py-5">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 inline-block">
            Media Bytes
          </h3>
          <div className="w-24 h-1 mx-auto mt-6" style={{
            background: 'linear-gradient(90deg, #7FB069 0%, #FDB833 100%)'
          }}></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <Slider {...settings} className="news-slider">
            {newsItems.map((item) => (
              <div key={item.id} className="px-3">
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-[420px]">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-48 object-cover flex-shrink-0"
                  />
                  <div className="p-6 flex flex-col flex-grow">
                    <a 
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-800 hover:text-orange-500 transition-colors duration-300 text-base md:text-lg font-normal leading-snug block mb-4 cursor-pointer flex-grow"
                    >
                      {item.title}
                    </a>
                    <small className="text-gray-500 text-sm mt-auto">{item.date}</small>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <style>{`
        .news-slider .slick-prev,
        .news-slider .slick-next {
          width: 40px;
          height: 40px;
          z-index: 10;
        }
        
        .news-slider .slick-prev {
          left: -50px;
        }
        
        .news-slider .slick-next {
          right: -50px;
        }
        
        .news-slider .slick-prev:before,
        .news-slider .slick-next:before {
          font-size: 40px;
          color: #333;
          opacity: 1;
        }
        
        .news-slider .slick-prev:hover:before,
        .news-slider .slick-next:hover:before {
          color: #F26430;
        }

        .news-slider .slick-track {
          display: flex !important;
          align-items: stretch;
        }

        .news-slider .slick-slide {
          height: inherit !important;
        }

        .news-slider .slick-slide > div {
          height: 100%;
        }

        @media (max-width: 1024px) {
          .news-slider .slick-prev {
            left: -30px;
          }
          
          .news-slider .slick-next {
            right: -30px;
          }
        }

        @media (max-width: 768px) {
          .news-slider .slick-prev {
            left: 10px;
          }
          
          .news-slider .slick-next {
            right: 10px;
          }
        }
      `}</style>
    </section>
  );
}
