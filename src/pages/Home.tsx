import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { VideoCard } from '../components/VideoCard';
import { VideoCarousel } from '../components/VideoCarousel';
import { videoIds, fetchVideoDetails, searchVideos } from '../data/videos';
import type { Video } from '../types';

const VIDEOS_PER_PAGE = 12;
const INITIAL_VISIBLE = 12;

// Loading skeleton component
const VideoCardSkeleton: React.FC = () => (
  <div className="flex flex-col gap-2 sm:gap-3">
    <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-lg sm:rounded-xl animate-pulse" />
    <div className="px-0.5 sm:px-1 space-y-2">
      <div className="h-4 sm:h-5 bg-neutral-200 dark:bg-neutral-800 rounded animate-pulse w-3/4" />
      <div className="h-3 bg-neutral-200 dark:bg-neutral-800 rounded animate-pulse w-full hidden sm:block" />
    </div>
  </div>
);

const Home: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  // Fetch videos from YouTube API
  useEffect(() => {
    const loadVideos = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const fetchedVideos = await fetchVideoDetails(videoIds);
        
        // Transform to Video type
        const transformedVideos: Video[] = fetchedVideos.map((v, index) => ({
          id: `vid${index + 1}`,
          videoId: v.videoId,
          title: v.title,
          description: v.description,
          duration: v.duration,
        }));
        
        setVideos(transformedVideos);
        setLastUpdated(new Date());
      } catch (err) {
        console.error('Error loading videos:', err);
        setError('Failed to load videos. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, []);

  // Filter videos based on search
  const filteredVideos = searchQuery 
    ? searchVideos(searchQuery, videos)
    : videos;

  const displayedVideos = filteredVideos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredVideos.length;

  // Get first 5 videos for carousel (newest first from API)
  const carouselVideos = videos.slice(0, 5);

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + VIDEOS_PER_PAGE, filteredVideos.length));
  };

  // Reset visible count when search changes
  useEffect(() => {
    setVisibleCount(VIDEOS_PER_PAGE);
  }, [searchQuery]);

  // Refresh videos
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen">
      {/* Hero Section with Video Carousel */}
      <div className="w-full max-w-[1280px] px-3 sm:px-4 md:px-6 lg:px-10 py-4 sm:py-6">
        <div className="@container">
          {/* Video Carousel - Shows loading state or videos */}
          {loading ? (
            <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
          ) : error ? (
            <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
              <div className="text-center p-4">
                <span className="material-symbols-outlined text-4xl sm:text-5xl text-red-500 mb-2">error</span>
                <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
                <button 
                  onClick={handleRefresh}
                  className="mt-3 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold"
                >
                  Retry
                </button>
              </div>
            </div>
          ) : (
            <VideoCarousel videos={carouselVideos} autoPlayInterval={5000} />
          )}
          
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
                  disabled={loading}
                />
                <div className="flex items-center justify-center bg-white dark:bg-[#2a1a1a] pr-1.5 sm:pr-2">
                  <button 
                    className="h-9 sm:h-10 md:h-12 px-3 sm:px-4 md:px-6 rounded-md sm:rounded-lg bg-primary text-white text-sm sm:text-base font-bold tracking-wide hover:bg-primary/90 transition-colors touch-manipulation disabled:opacity-50"
                    disabled={loading}
                  >
                    <span className="hidden sm:inline">Search</span>
                    <span className="sm:hidden material-symbols-outlined">search</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Last updated timestamp */}
            {lastUpdated && !loading && (
              <p className="mt-2 text-xs text-text-sub/60 dark:text-gray-500">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </p>
            )}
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
              {loading 
                ? 'Loading videos from YouTube...'
                : searchQuery 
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
        {loading ? (
          // Loading skeletons
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <VideoCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          // Error state
          <div className="text-center py-12 sm:py-16">
            <span className="material-symbols-outlined text-4xl sm:text-6xl text-red-500/50 mb-3 sm:mb-4">error</span>
            <h3 className="text-lg sm:text-xl font-bold text-text-main dark:text-white mb-2">Failed to load videos</h3>
            <p className="text-text-sub dark:text-gray-400 mb-4">{error}</p>
            <button 
              onClick={handleRefresh}
              className="px-6 py-2.5 bg-primary text-white rounded-lg font-bold text-sm sm:text-base hover:bg-primary/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : filteredVideos.length > 0 ? (
          <>
            {/* Mobile: 2 columns, Tablet: 2 columns, Desktop: 4 columns */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
              {displayedVideos.map((video, index) => (
                <div key={video.id} className="relative">
                  {/* New badge on first video */}
                  {index === 0 && !searchQuery && (
                    <div className="absolute -top-2 -right-2 z-10 bg-primary text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
                      NEW
                    </div>
                  )}
                  <VideoCard video={video} />
                </div>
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
