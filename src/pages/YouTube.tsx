import React from 'react';
import { Link } from 'react-router-dom';

const YouTube: React.FC = () => {
  return (
    <div className="flex flex-col items-center w-full min-h-screen">
      {/* Hero Section */}
      <div className="w-full bg-gradient-to-br from-red-600 to-red-800 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-6 shadow-xl">
            <svg className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
            Old Heritage on YouTube
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
            Explore India's rich heritage through our documentary videos
          </p>
        </div>
      </div>

      {/* Channel Preview */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Featured Video Preview */}
          <div className="relative group">
            <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-black">
              <img 
                src="https://images.unsplash.com/photo-1592639296346-560c37a8f724?w=800&q=80" 
                alt="Featured Video"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform cursor-pointer">
                  <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Channel Info */}
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main dark:text-white">
              @OldHeritage01
            </h2>
            <p className="text-text-sub dark:text-gray-400 leading-relaxed">
              Welcome to Old Heritage! We are passionate about documenting and sharing the rich architectural and cultural heritage of India. Our channel features detailed explorations of historical monuments, ancient temples, beautiful mosques, intricate stepwells, and forgotten heritage sites across Gujarat and beyond.
            </p>
            <p className="text-text-sub dark:text-gray-400 leading-relaxed">
              Each video is crafted to take you on a visual journey through time, showcasing the magnificent craftsmanship, historical significance, and architectural brilliance of these timeless structures.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="https://www.youtube.com/@OldHeritage01"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                Visit Channel
              </a>
              <Link 
                to="/explore"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-light transition-all duration-300"
              >
                <span className="material-symbols-outlined">video_library</span>
                Watch Videos
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Content Categories */}
      <div className="w-full bg-neutral-100 dark:bg-neutral-900 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main dark:text-white text-center mb-12">
            What You'll Find on Our Channel
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: 'mosque',
                title: 'Historical Masjids',
                description: 'Explore ancient mosques with stunning Islamic architecture and intricate designs.',
              },
              {
                icon: 'temple_buddhist',
                title: 'Ancient Temples',
                description: 'Discover beautifully carved temples showcasing Hindu and Jain architectural brilliance.',
              },
              {
                icon: 'water',
                title: 'Stepwells',
                description: 'Marvel at the engineering genius of traditional water management systems.',
              },
              {
                icon: 'castle',
                title: 'Monuments',
                description: 'Visit historical monuments and learn about their cultural significance.',
              },
              {
                icon: 'church',
                title: 'Heritage Sites',
                description: 'Explore churches, synagogues, and other historical religious sites.',
              },
              {
                icon: 'account_balance',
                title: 'Museums',
                description: 'Tour museums housing artifacts and treasures from India\'s rich past.',
              },
            ].map((category) => (
              <div 
                key={category.title}
                className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-2xl text-primary">{category.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">{category.title}</h3>
                <p className="text-text-sub dark:text-gray-400 text-sm">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Subscribe CTA */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-text-main dark:text-white mb-4">
          Don't Miss Our Latest Videos
        </h2>
        <p className="text-text-sub dark:text-gray-400 mb-8 max-w-2xl mx-auto">
          Subscribe to our YouTube channel and hit the notification bell to stay updated with new heritage explorations every week.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="https://www.youtube.com/@OldHeritage01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-red-600 text-white rounded-xl font-bold text-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Subscribe Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default YouTube;
