export function Footer() {
  return (
    <footer className="bg-gray-100 ">
      <div className="pt-5 pb-5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <img 
                src="https://refexcapital.com/images/logo.png" 
                alt="Refex Capital" 
                className="h-12 md:h-14 lg:h-16"
              />
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-6">Discover</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/about-us" className="text-gray-600 hover:text-orange-500 transition-colors duration-300 cursor-pointer whitespace-nowrap">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="/team" className="text-gray-600 hover:text-orange-500 transition-colors duration-300 cursor-pointer whitespace-nowrap">
                    Team
                  </a>
                </li>
                <li>
                  <a href="/portfolio" className="text-gray-600 hover:text-orange-500 transition-colors duration-300 cursor-pointer whitespace-nowrap">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="/careers" className="text-gray-600 hover:text-orange-500 transition-colors duration-300 cursor-pointer whitespace-nowrap">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-6">Connect</h4>
              <ul className="space-y-3">
                <li>
                  <a href="/contact-us" className="text-gray-600 hover:text-orange-500 transition-colors duration-300 cursor-pointer whitespace-nowrap">
                    Contact us
                  </a>
                </li>
                <li>
                  <a href="/submit-business-plan" className="text-gray-600 hover:text-orange-500 transition-colors duration-300 cursor-pointer whitespace-nowrap">
                    Submit Business Plan
                  </a>
                </li>
                <li>
                  <a href="tel:+914443405950" className="text-gray-600 hover:text-orange-500 transition-colors duration-300 cursor-pointer whitespace-nowrap">
                    (+91) 44 4340 5950
                  </a>
                </li>
                <li>
                  <a href="mailto:info@refexcapital.com" className="text-gray-600 hover:text-orange-500 transition-colors duration-300 cursor-pointer whitespace-nowrap">
                    info[at]refexcapital.com
                  </a>
                </li>
              </ul>
              <div className="flex gap-4 mt-6">
                <a 
                  href="https://twitter.com/refexcap?lang=en" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-gray-700 hover:text-white hover:bg-orange-500 transition-all duration-300 cursor-pointer"
                >
                  <i className="fab fa-twitter"></i>
                </a>
                <a 
                  href="https://www.linkedin.com/company/refexcapital/?originalSubdomain=in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-gray-700 hover:text-white hover:bg-orange-500 transition-all duration-300 cursor-pointer"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-6">Address</h4>
              <p className="text-gray-600 leading-relaxed">
                Refex Capital, 11th Floor,<br />
                Bascon Futura SV IT Park,<br />
                Venkatanarayana Road,<br />
                T Nagar, Chennai – 600017
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-200 py-6">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-600 text-sm">
              ©2020 Refex Capital. All Rights Reserved
            </p>
            <a 
              href="https://readdy.ai/?origin=logo" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-orange-500 text-xs mt-2 inline-block cursor-pointer whitespace-nowrap"
            >
              Powered by Readdy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}