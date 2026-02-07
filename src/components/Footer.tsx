import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white dark:bg-[#1a0a0a] border-t border-[#e7dada] dark:border-[#3a2a2a] pt-12 pb-8 mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-sm">
            <Link to="/" className="flex items-center gap-3 text-text-main dark:text-white">
              <div className="size-6 text-primary">
                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"></path>
                </svg>
              </div>
              <span className="text-xl font-bold font-serif">Old Heritage</span>
            </Link>
            <p className="text-text-sub dark:text-gray-400 text-sm leading-relaxed">
              Preserving the monuments, stories, and cultural legacy of India for future generations.
            </p>
          </div>
          <div className="flex flex-wrap gap-12">
            <div className="flex flex-col gap-3">
              <h4 className="text-text-main dark:text-white font-bold text-sm uppercase tracking-wider">Discover</h4>
              <Link to="/" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Home</Link>
              <Link to="/explore" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Videos</Link>
              <Link to="/youtube" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">YouTube Channel</Link>
              <Link to="/about" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">About Us</Link>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-text-main dark:text-white font-bold text-sm uppercase tracking-wider">Categories</h4>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Temples</a>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Masjids</a>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Stepwells</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-[#f0e6e6] dark:border-white/10 pt-8 mt-4">
          <p className="text-text-sub dark:text-gray-500 text-xs">© 2024 Old Heritage. All rights reserved.</p>
          <div className="flex gap-4 items-center">
            <a 
              href="https://www.youtube.com/@OldHeritage01" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-sub dark:text-gray-400 hover:text-primary transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a 
              href="#" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-text-sub dark:text-gray-400 hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
