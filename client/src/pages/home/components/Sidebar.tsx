import { Link, useLocation } from 'react-router-dom';
import { useMenu } from './Header';

const Sidebar = () => {
  const location = useLocation();
  const { isOpen, setIsOpen } = useMenu();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about-us', label: 'About Us' },
    { path: '/aabhuti-fund', label: 'Aabhuti Fund' },
    { path: '/team', label: 'Team' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/submit-business-plan', label: 'Submit Business Plan' },
    { path: '/careers', label: 'Careers' },
    { path: '/contact-us', label: 'Contact Us' },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Sidebar */}
      <div 
        className={`fixed right-0 top-20 h-[calc(100%-5rem)] bg-white shadow-2xl z-40 transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="navigation"
        aria-label="Main navigation"
        style={{ width: '280px' }}
      >
        <div className="flex flex-col h-full pt-4 pb-8">
          <nav className="flex-1">
            <ul className="flex flex-col">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      onClick={handleLinkClick}
                      className={`block py-4 px-8 text-base transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'gradient-text font-bold'
                          : 'text-gray-800 hover:gradient-text hover:font-bold'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      <style>{`
        .gradient-text {
          background: linear-gradient(90deg, rgba(56, 132, 169, 1) 10%, rgba(108, 182, 97, 1) 25%, rgba(225, 122, 51, 1) 35%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: bold;
        }
      `}</style>
    </>
  );
};

export default Sidebar;
