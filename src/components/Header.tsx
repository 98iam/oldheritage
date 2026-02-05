import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-[#e7dada] dark:border-[#3a2a2a]">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-10 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4 text-text-main dark:text-white">
          <div className="size-8 text-primary">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold font-serif tracking-tight">Old Heritage</h2>
        </Link>

        <div className="hidden lg:flex flex-1 justify-end gap-8 items-center">
          <nav className="flex items-center gap-8">
            <Link to="/explore" className="text-sm font-medium hover:text-primary transition-colors">Explore</Link>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Eras</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Cities</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Documentaries</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">About Us</a>
          </nav>
          <div className="flex gap-3">
            <button className="flex items-center justify-center rounded-lg h-10 px-6 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors shadow-sm">
              Donate
            </button>
            <button className="flex items-center justify-center rounded-lg h-10 px-6 bg-white dark:bg-white/10 border border-[#e7dada] dark:border-white/10 text-text-main dark:text-white text-sm font-bold hover:bg-gray-50 dark:hover:bg-white/20 transition-colors">
              Login
            </button>
          </div>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="lg:hidden text-text-main dark:text-white"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>

      {/* Mobile Menu (Simple Implementation) */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-[#e7dada] dark:border-[#3a2a2a] bg-background-light dark:bg-background-dark p-4">
          <nav className="flex flex-col gap-4">
             <Link to="/explore" className="text-sm font-medium hover:text-primary transition-colors">Explore</Link>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Eras</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Cities</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">About Us</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
