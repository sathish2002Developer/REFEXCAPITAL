import { useInView } from 'react-intersection-observer';

export function VisionSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2
  });

  return (
    <section className="pt-0 pb-0 bg-white relative overflow-hidden">
      <div 
        className="absolute right-0 top-0 bottom-0 w-1/2 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: 'url(https://refexcapital.com/images/growth-chart.png)'
        }}
      ></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div 
          ref={ref}
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
          <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider mb-4">
            We Invest In
          </p>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-light text-gray-800 mb-8">
            Founders with vision & passion
          </h3>
          <div className="w-24 h-1 mx-auto mb-8" style={{
            background: 'linear-gradient(90deg, #7FB069 0%, #FDB833 100%)'
          }}></div>
          <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
            We are an early stage venture capital fund. We focus on passionate individuals with innovative ideas and catalyse their success.
          </p>
        </div>
      </div>
    </section>
  );
}