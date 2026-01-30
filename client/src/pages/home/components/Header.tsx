import { useState, createContext, useContext } from 'react';

interface MenuContextType {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export const useMenu = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error('useMenu must be used within MenuProvider');
  }
  return context;
};

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <MenuContext.Provider value={{ isOpen, setIsOpen }}>
      {children}
    </MenuContext.Provider>
  );
}

export function Header() {
  const { isOpen, setIsOpen } = useMenu();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <a href="/" className="cursor-pointer">
            <img 
              src="https://refexcapital.com/images/logo.png" 
              alt="Refex Capital" 
              className="h-12 md:h-14 lg:h-16"
            />
          </a>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 cursor-pointer group"
            aria-label="Toggle menu"
          >
            <span 
              className={`block w-7 h-0.5 transition-all duration-300 ${
                isOpen ? 'rotate-45 translate-y-2' : ''
              }`}
              style={{
                background: 'linear-gradient(135deg, rgb(56, 132, 169) 0%, rgb(108, 182, 97) 50%, rgb(225, 122, 51) 100%)'
              }}
            ></span>
            <span 
              className={`block w-7 h-0.5 transition-all duration-300 ${
                isOpen ? 'opacity-0' : ''
              }`}
              style={{
                background: 'linear-gradient(135deg, rgb(56, 132, 169) 0%, rgb(108, 182, 97) 50%, rgb(225, 122, 51) 100%)'
              }}
            ></span>
            <span 
              className={`block w-7 h-0.5 transition-all duration-300 ${
                isOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
              style={{
                background: 'linear-gradient(135deg, rgb(56, 132, 169) 0%, rgb(108, 182, 97) 50%, rgb(225, 122, 51) 100%)'
              }}
            ></span>
          </button>
        </div>
      </div>
    </header>
  );
}
