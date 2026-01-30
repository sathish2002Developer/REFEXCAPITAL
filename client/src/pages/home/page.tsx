import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header, MenuProvider } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { VisionSection } from './components/VisionSection';
import { StatsSection } from './components/StatsSection';
import { MediaSection } from './components/MediaSection';
import { Footer } from './components/Footer';
import Sidebar from './components/Sidebar';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top when home page is visited
    if (location.pathname === '/') {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    }
  }, [location.pathname]);

  return (
    <MenuProvider>
      <div className="wrapper">
        <Header />
        <HeroSection />
        <VisionSection />
        <StatsSection />
        <MediaSection />
        <Footer />
        <Sidebar />
      </div>
    </MenuProvider>
  );
}
