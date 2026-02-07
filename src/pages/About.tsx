import React from 'react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col items-center w-full min-h-screen">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-r from-primary/10 to-primary/5 dark:from-primary/20 dark:to-primary/10 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-text-main dark:text-white mb-4">
            About Old Heritage
          </h1>
          <p className="text-lg sm:text-xl text-text-sub dark:text-gray-400 max-w-2xl mx-auto">
            Preserving India's rich cultural and architectural heritage through the lens of history
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80" 
                alt="Heritage Monument"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-xl shadow-xl hidden sm:block">
              <p className="text-3xl font-bold">50+</p>
              <p className="text-sm">Videos</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main dark:text-white">
              Our Mission
            </h2>
            <p className="text-text-sub dark:text-gray-400 leading-relaxed">
              Old Heritage is dedicated to documenting and preserving the architectural marvels, historical sites, and cultural treasures of India. Through our YouTube channel, we bring you closer to the monuments, temples, mosques, stepwells, and heritage sites that define our rich history.
            </p>
            <p className="text-text-sub dark:text-gray-400 leading-relaxed">
              From the ancient stepwells of Gujarat to the magnificent mosques of Ahmedabad, from forgotten monuments to well-known heritage sites, we explore them all. Our goal is to educate, inspire, and create awareness about the importance of preserving our cultural heritage for future generations.
            </p>
            
            <div className="pt-4">
              <h3 className="text-xl font-bold text-text-main dark:text-white mb-4">What We Cover</h3>
              <div className="grid grid-cols-2 gap-3">
                {['Ancient Temples', 'Historical Mosques', 'Stepwells', 'Monuments', 'Heritage Sites', 'Architectural Marvels'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <span className="text-text-sub dark:text-gray-400 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="w-full bg-neutral-100 dark:bg-neutral-900 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Videos' },
              { number: '30+', label: 'Locations' },
              { number: '10K+', label: 'Subscribers' },
              { number: '100K+', label: 'Views' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-primary">{stat.number}</p>
                <p className="text-text-sub dark:text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main dark:text-white mb-4">
          Join Our Journey
        </h2>
        <p className="text-text-sub dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Subscribe to our YouTube channel to stay updated with the latest heritage explorations and documentaries.
        </p>
        <a 
          href="https://www.youtube.com/@OldHeritage01"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary-light transition-all duration-300 transform hover:scale-105"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          Subscribe on YouTube
        </a>
      </div>
    </div>
  );
};

export default About;
