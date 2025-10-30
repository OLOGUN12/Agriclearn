import React from 'react';

const Header: React.FC = () => {
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-brand-light-green" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 7a1 1 0 00-2 0v1a1 1 0 002 0V7zm4 0a1 1 0 00-2 0v1a1 1 0 002 0V7zm4 0a1 1 0 00-2 0v1a1 1 0 002 0V7z" clipRule="evenodd" />
              <path d="M10 2a1 1 0 00-1 1v1a1 1 0 102 0V3a1 1 0 00-1-1zM9 4.414V14a1 1 0 001 1h2a1 1 0 100-2h-1V4.414a1 1 0 00-2 0z" />
            </svg>
            <span className="text-2xl font-bold text-brand-green">AgriLearn</span>
          </div>
          <nav className="flex items-center">
            <button
              onClick={() => handleScroll('curriculum')}
              className="text-base font-medium text-brand-gray hover:text-brand-light-green transition-colors"
            >
              Curriculum
            </button>
            <button
              onClick={() => handleScroll('faq')}
              className="ml-8 text-base font-medium text-brand-gray hover:text-brand-light-green transition-colors"
            >
              FAQ
            </button>
            <a
                href="https://moodlecloud.com.ng/login/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-8 inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-light-green hover:bg-brand-green transition-colors"
            >
                Login
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
