import React from 'react';
import { Link } from 'react-router-dom';
import { VideoCard } from '../components/VideoCard';
import { VideoCarousel } from '../components/VideoCarousel';
import { featuredVideos } from '../data/videos';
import { searchVideos } from '../data/videos';

const VIDEOS_PER_PAGE = 12;
const INITIAL_VISIBLE = 12;

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [visibleCount, setVisibleCount] = React.useState(INITIAL_VISIBLE);

  const filteredVideos = searchQuery 
    ? searchVideos(searchQuery)
    : featuredVideos;

  const displayedVideos = filteredVideos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredVideos.length;

  // Get first 5 videos for the carousel
  const carouselVideos = featuredVideos.slice(0, 5);

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + VIDEOS_PER_PAGE, filteredVideos.length));
  };

  React.useEffect(() => {
    setVisibleCount(VIDEOS_PER_PAGE);
  }, [searchQuery]);

  return (
    <div className="flex flex-col items-center w-full min-h-screen">
      {/* Hero Section with Video Carousel */}
      <div className="w-full max-w-[1280px] px-3 sm:px-4 md:px-6 lg:px-10 py-4 sm:py-6">
        <div className="@container">
          {/* Video Carousel - Auto-rotating first 5 videos */}
          <VideoCarousel videos={carouselVideos} autoPlayInterval={5000} />
          
          {/* Search Section Below Carousel */}
          <div className="mt-6 sm:mt-8 flex flex-col items-center">
            <div className="flex flex-col gap-3 sm:gap-4 text-center mb-4 sm:mb-6">
              <h1 className="text-text-main dark:text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif font-black leading-tight tracking-tight">
                Rediscovering Ancient Bharat
              </h1>
              <h2 className="text-text-sub dark:text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl font-normal leading-relaxed max-w-2xl mx-auto px-2 sm:px-4">
                Journey through the timeless history of Indian civilization, from the Indus Valley to the height of the Vijayanagara Empire.
              </h2>
            </div>
            
            <div className="flex flex-col w-full max-w-[580px] px-2 sm:px-0">
              <div className="flex w-full items-stretch rounded-lg sm:rounded-xl h-12 sm:h-14 md:h-16 shadow-lg overflow-hidden ring-1 ring-[#e7dada] dark:ring-[#3a2a2a]">
                <div className="flex items-center justify-center pl-3 sm:pl-4 md:pl-5 bg-white dark:bg-[#2a1a1a] border-r-0 text-primary">
                  <span className="material-symbols-outlined text-xl sm:text-2xl">search</span>
                </div>
                <input
                  className="flex w-full flex-1 border-0 bg-white dark:bg-[#2a1a1a] text-text-main dark:text-white placeholder:text-text-sub/60 dark:placeholder:text-gray-500 h-full px-3 sm:px-4 text-sm sm:text-base focus:ring-0 focus:outline-none"
                  placeholder="Search videos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="flex items-center justify-center bg-white dark:bg-[#2a1a1a] pr-1.5 sm:pr-2">
                  <button className="h-9 sm:h-10 md:h-12 px-3 sm:px-4 md:px-6 rounded-md sm:rounded-lg bg-primary text-white text-sm sm:text-base font-bold tracking-wide hover:bg-primary/90 transition-colors touch-manipulation">
                    <span className="hidden sm:inline">Search</span>
                    <span className="sm:hidden material-symbols-outlined">search</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section Header */}
      <div className="w-full max-w-[1280px] px-3 sm:px-4 md:px-6 lg:px-10 pt-6 sm:pt-8 md:pt-10 pb-3 sm:pb-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#e7dada] dark:border-[#3a2a2a] pb-3 sm:pb-4 gap-2 sm:gap-0">
          <div>
            <h2 className="text-text-main dark:text-white text-xl sm:text-2xl md:text-3xl font-bold font-serif leading-tight">
              {searchQuery ? `Search Results (${filteredVideos.length})` : 'Latest Videos'}
            </h2>
            <p className="text-text-sub dark:text-gray-400 mt-1 text-sm sm:text-base">
              {searchQuery 
                ? `Found ${filteredVideos.length} video${filteredVideos.length !== 1 ? 's' : ''} matching "${searchQuery}"`
                : 'Watch the latest explorations from the channel'
              }
            </p>
          </div>
          <Link to="/explore" className="flex items-center text-primary font-bold text-sm hover:underline gap-1 mt-2 sm:mt-0">
            View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="w-full max-w-[1280px] px-3 sm:px-4 md:px-6 lg:px-10 pb-8 sm:pb-12 md:pb-16">
        {filteredVideos.length > 0 ? (
          <>
            {/* Mobile: 2 columns, Tablet: 2 columns, Desktop: 4 columns */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {displayedVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
            
            {/* Load More Button */}
            {!searchQuery && hasMore && (
              <div className="mt-6 sm:mt-8 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  className="flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg bg-white dark:bg-neutral-800 border-2 border-primary text-primary font-bold text-sm sm:text-base hover:bg-primary hover:text-white transition-all duration-300 touch-manipulation active:scale-95"
                >
                  <span>Load More</span>
                  <span className="material-symbols-outlined">expand_more</span>
                </button>
              </div>
            )}
            
            {/* Showing count */}
            {!searchQuery && (
              <p className="text-center mt-3 sm:mt-4 text-text-sub dark:text-gray-400 text-xs sm:text-sm">
                Showing {displayedVideos.length} of {filteredVideos.length} videos
              </p>
            )}
          </>
        ) : (
          <div className="text-center py-12 sm:py-16">
            <span className="material-symbols-outlined text-4xl sm:text-6xl text-text-sub/30 mb-3 sm:mb-4">search_off</span>
            <h3 className="text-lg sm:text-xl font-bold text-text-main dark:text-white mb-2">No videos found</h3>
            <p className="text-text-sub dark:text-gray-400 text-sm sm:text-base">Try adjusting your search terms</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
