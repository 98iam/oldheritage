import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';

// Check theme on initial load
const getInitialTheme = (): boolean => {
  if (typeof window === 'undefined') return false;
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    return true;
  }
  return false;
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => getInitialTheme());

  // Apply dark mode class when state changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isMenuOpen && !target.closest('header')) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-[#e7dada] dark:border-[#3a2a2a]">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-3 sm:py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-4 text-text-main dark:text-white">
            <div className="size-7 sm:size-8 text-primary flex-shrink-0">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"></path>
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif tracking-tight">Old Heritage</h2>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-1 justify-end gap-6 xl:gap-8 items-center">
            <nav className="flex items-center gap-6 xl:gap-8">
              <Link to="/explore" className="text-sm font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors">Explore</Link>
              <a href="#" className="text-sm font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors">Eras</a>
              <a href="#" className="text-sm font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors">Cities</a>
              <a href="#" className="text-sm font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors">Documentaries</a>
              <a href="#" className="text-sm font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors">About Us</a>
            </nav>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-text-main dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors touch-manipulation"
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span className="material-symbols-outlined text-lg sm:text-xl">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Dark Mode Toggle - Mobile */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-text-main dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors touch-manipulation"
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span className="material-symbols-outlined text-xl">
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="text-text-main dark:text-white p-2.5 touch-manipulation"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="material-symbols-outlined text-2xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Mobile Menu Panel */}
          <div className="fixed top-[57px] sm:top-[65px] left-0 right-0 z-50 lg:hidden">
            <div className="bg-background-light dark:bg-background-dark border-b border-[#e7dada] dark:border-[#3a2a2a] shadow-xl">
              <nav className="flex flex-col p-4">
                <Link 
                  to="/explore" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base sm:text-lg font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors py-3 px-2 border-b border-[#e7dada] dark:border-[#3a2a2a] last:border-0"
                >
                  Explore
                </Link>
                <a 
                  href="#" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base sm:text-lg font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors py-3 px-2 border-b border-[#e7dada] dark:border-[#3a2a2a] last:border-0"
                >
                  Eras
                </a>
                <a 
                  href="#" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base sm:text-lg font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors py-3 px-2 border-b border-[#e7dada] dark:border-[#3a2a2a] last:border-0"
                >
                  Cities
                </a>
                <a 
                  href="#" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base sm:text-lg font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors py-3 px-2 border-b border-[#e7dada] dark:border-[#3a2a2a] last:border-0"
                >
                  Documentaries
                </a>
                <a 
                  href="#" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-base sm:text-lg font-medium text-text-main dark:text-gray-200 hover:text-primary transition-colors py-3 px-2"
                >
                  About Us
                </a>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
