import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5
  });

  useEffect(() => {
    if (!inView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [inView, end, duration]);

  return <span ref={ref}>{count}</span>;
}

export function StatsSection() {
  return (
    <section className="pt-0 pb-0 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="mb-4">
                <p className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-800">
                  <CountUp end={21} />
                </p>
                <div className="w-16 h-1 mx-auto mt-4" style={{
                  background: 'linear-gradient(90deg, #2E7D9A 0%, #7FB069 100%)'
                }}></div>
              </div>
              <p className="text-xs md:text-sm text-gray-600 uppercase tracking-wider leading-relaxed">
                INVESTEE<br />COMPANIES
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4">
                <p className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-800">
                  <CountUp end={3} />
                </p>
                <div className="w-16 h-1 mx-auto mt-4" style={{
                  background: 'linear-gradient(90deg, #7FB069 0%, #FDB833 100%)'
                }}></div>
              </div>
              <p className="text-xs md:text-sm text-gray-600 uppercase tracking-wider">
                EXITS
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4">
                <p className="text-5xl md:text-6xl lg:text-7xl font-light text-gray-800">
                  $<CountUp end={28} />
                </p>
                <div className="w-16 h-1 mx-auto mt-4" style={{
                  background: 'linear-gradient(90deg, #FDB833 0%, #F26430 100%)'
                }}></div>
              </div>
              <p className="text-xs md:text-sm text-gray-600 uppercase tracking-wider leading-relaxed">
                MILLION<br />FUND SIZE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}