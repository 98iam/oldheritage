import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-white dark:bg-[#1a0a0a] border-t border-[#e7dada] dark:border-[#3a2a2a] pt-12 pb-8 mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-sm">
            <div className="flex items-center gap-3 text-text-main dark:text-white">
              <div className="size-6 text-primary">
                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 7.27094L4 42.4379Z"></path>
                </svg>
              </div>
              <span className="text-xl font-bold font-serif">Old Heritage</span>
            </div>
            <p className="text-text-sub dark:text-gray-400 text-sm leading-relaxed">
              Preserving the monuments, stories, and cultural legacy of India for future generations.
            </p>
          </div>
          <div className="flex flex-wrap gap-12">
            <div className="flex flex-col gap-3">
              <h4 className="text-text-main dark:text-white font-bold text-sm uppercase tracking-wider">Discover</h4>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Eras</a>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Dynasties</a>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Cities</a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-text-main dark:text-white font-bold text-sm uppercase tracking-wider">Support</h4>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Donate</a>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Membership</a>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Volunteer</a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-text-main dark:text-white font-bold text-sm uppercase tracking-wider">Legal</h4>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Privacy</a>
              <a href="#" className="text-text-sub dark:text-gray-400 text-sm hover:text-primary">Terms</a>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-[#f0e6e6] dark:border-white/10 pt-8 mt-4">
          <p className="text-text-sub dark:text-gray-500 text-xs">© 2023 Old Heritage Digital Archives. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-text-sub dark:text-gray-400 hover:text-primary"><span className="material-symbols-outlined text-lg">public</span></a>
            <a href="#" className="text-text-sub dark:text-gray-400 hover:text-primary"><span className="material-symbols-outlined text-lg">mail</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
