import { useState, useEffect } from 'react';
import Slider from 'react-slick';

const slides = [
  {
    id: 1,
    logo: 'https://refexcapital.com/images/orbo-logo.png',
    name: 'Manoj Shinde',
    company: 'ORBO.AI',
    image: 'https://refexcapital.com/images/manoj-shinde.png'
  },
  {
    id: 2,
    logo: 'https://refexcapital.com/images/detect-technologies-logo.png',
    name: 'Daniel Raj',
    company: 'DETECT TECHNOLOGIES',
    image: 'https://refexcapital.com/images/intugine-founder.png'
  },
  {
    id: 3,
    logo: 'https://refexcapital.com/images/niki.png',
    name: 'Sachin Jaiswal',
    company: 'NIKI.AI',
    image: '	https://refexcapital.com/images/niki-founder.png'
  },
  {
    id: 4,
    logo: 'https://refexcapital.com/images/intugine_ban_logo.jpg',
    name: 'Harshit Shrivastava',
    company: 'INTUGINE TECHNOLOGIES',
    image: 'https://refexcapital.com/images/intugine-founders.png'
  },
  {
    id: 5,
    logo: 'https://refexcapital.com/images/toch.jpg',
    name: 'Vinayak Srivastav',
    company: 'TOCH',
    image: '	https://refexcapital.com/images/vinayak-srivastav.png'
  },
  {
    id: 6,
    logo: 'https://refexcapital.com/images/rage-coffee.png',
    name: 'Bharath Sethi',
    company: 'Rage Coffee',
    image: 'https://refexcapital.com/images/bharath-sethi-rage-coffee.png'
  },
  {
    id: 7,
    logo: 'https://refexcapital.com/images/blu_smart_logo.png',
    name: 'Punit K Goyal',
    company: 'Blu Smart',
    image: 'https://refexcapital.com/images/punit-goyal-blusmart.png'
  }
];

export function HeroSection() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
    fade: true,
    cssEase: 'ease-in-out'
  };

  return (
    <section className="relative bg-white pt-20 pb-0 overflow-hidden" style={{ height: '450px' }}>
      <div className="container mx-auto px-4 h-full">
        <div className="flex items-center justify-start h-full relative">
          {/* Square Box with Gradient Border */}
          <div 
            className={`relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 flex-shrink-0 transition-all duration-700 ${animate ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}
          >
            {/* Gradient Border */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, #3884A9 0%, #6CB661 25%, #E17A33 50%, #E17A33 100%)',
                padding: '8px'
              }}
            >
              {/* White Inner Box */}
              <div className="w-full h-full bg-white flex items-center justify-center px-6 md:px-8">
                <div className="text-lg md:text-xl lg:text-2xl font-light text-gray-800 leading-tight text-left">
                  We help entrepreneurs<br />achieve their <em className="text-orange-500 not-italic font-normal">vision!</em>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Content - Overlapping the square */}
          <div className="hero-slider-container absolute left-36 md:left-40 lg:left-48 right-0 top-1/2 -translate-y-1/2">
            <Slider {...settings} className="hero-slider">
              {slides.map((slide) => (
                <div key={slide.id}>
                  <div className="relative h-[350px] md:h-[380px] lg:h-[400px] flex items-center  px-4 md:px-8 lg:px-8">
                    <div className="relative z-10 flex items-center justify-between gap-6 md:gap-8 lg:gap-12">
                      <img 
                        src={slide.logo} 
                        alt={slide.company}
                        className="w-12 h-12 md:w-14 md:h-14 object-contain flex-shrink-0 self-center"
                      />
                      <div className="text-left self-center">
                        <h1 className="text-lg md:text-xl lg:text-2xl font-light text-gray-800 mb-1">
                          {slide.name}
                        </h1>
                        <h2 className="text-sm md:text-base lg:text-lg font-normal text-gray-700 tracking-wide">
                          {slide.company}
                        </h2>
                      </div>
                      <img 
                        src={slide.image} 
                        alt={slide.name}
                        className="object-contain flex-shrink-0 self-center"
                        style={{ width: '300px', height: '300px' }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      <style>{`
        .hero-slider .slick-prev,
        .hero-slider .slick-next {
          width: 28px;
          height: 28px;
          z-index: 20;
        }
        
        .hero-slider .slick-prev {
          left: 50%;
          transform: translateX(-40px);
          bottom: 30px;
          top: auto;
        }
        
        .hero-slider .slick-next {
          right: auto;
          left: 50%;
          transform: translateX(12px);
          bottom: 30px;
          top: auto;
        }
        
        .hero-slider .slick-prev:before,
        .hero-slider .slick-next:before {
          font-size: 28px;
          color: #333;
          opacity: 1;
        }
        
        .hero-slider .slick-prev:hover:before,
        .hero-slider .slick-next:hover:before {
          color: #E17A33;
        }

        @media (max-width: 768px) {
          .hero-slider .slick-prev {
            transform: translateX(-35px);
            bottom: 25px;
          }
          
          .hero-slider .slick-next {
            transform: translateX(8px);
            bottom: 25px;
          }
          
          .hero-slider .slick-prev:before,
          .hero-slider .slick-next:before {
            font-size: 24px;
          }
        }
      `}</style>
    </section>
  );
}
