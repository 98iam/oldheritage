import React, { useState, useEffect } from 'react';
import { VideoCard } from '../components/VideoCard';
import { videoIds, fetchVideoDetails, searchVideos } from '../data/videos';
import type { Video } from '../types';

const VIDEOS_PER_PAGE = 12;
const INITIAL_VISIBLE = 12;

const videoCategories = ['All', 'Architecture', 'History', 'Temples', 'Mosques', 'Stepwells', 'Documentaries'];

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

const Explore: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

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
      } catch (err) {
        console.error('Error loading videos:', err);
        setError('Failed to load videos. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, []);

  const filteredVideos = React.useMemo(() => {
    let filtered = searchQuery ? searchVideos(searchQuery, videos) : videos;
    
    if (activeCategory !== 'All') {
      filtered = filtered.filter(video => 
        video.title.toLowerCase().includes(activeCategory.toLowerCase()) ||
        video.description.toLowerCase().includes(activeCategory.toLowerCase())
      );
    }
    
    return filtered;
  }, [searchQuery, activeCategory, videos]);
  
  const displayedVideos = filteredVideos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredVideos.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + VIDEOS_PER_PAGE, filteredVideos.length));
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(INITIAL_VISIBLE);
  };

  // Refresh videos
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen">
      <div className="w-full max-w-7xl px-3 sm:px-4 md:px-6 lg:px-10 py-4 sm:py-6 md:py-8 flex flex-col gap-4 sm:gap-6">
        {/* Page Header */}
        <div className="flex flex-col gap-2 pb-2 sm:pb-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-[#181010] dark:text-white">
            Video Archives
          </h1>
          <p className="text-[#8d5e5e] dark:text-gray-400 text-sm sm:text-base max-w-2xl">
            {loading 
              ? 'Loading videos from YouTube...'
              : `Explore our complete collection of ${videos.length} documentary videos showcasing India's rich architectural and cultural heritage.`
            }
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex w-full max-w-2xl">
          <div className="flex w-full items-stretch rounded-lg sm:rounded-xl h-11 sm:h-12 shadow-md overflow-hidden ring-1 ring-[#e6dddd] dark:ring-[#443333]">
            <div className="flex items-center justify-center pl-3 sm:pl-4 bg-white dark:bg-[#2a1a1a] border-r-0 text-primary">
              <span className="material-symbols-outlined text-lg sm:text-xl">search</span>
            </div>
            <input
              className="flex w-full flex-1 border-0 bg-white dark:bg-[#2a1a1a] text-text-main dark:text-white placeholder:text-text-sub/60 dark:placeholder:text-gray-500 h-full px-3 sm:px-4 text-sm sm:text-base focus:ring-0 focus:outline-none"
              placeholder="Search videos..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              disabled={loading}
            />
            {searchQuery && (
              <button 
                onClick={() => handleSearchChange('')}
                className="flex items-center justify-center px-2 sm:px-3 bg-white dark:bg-[#2a1a1a] text-text-sub hover:text-primary transition-colors touch-manipulation"
              >
                <span className="material-symbols-outlined text-lg sm:text-xl">close</span>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="sticky top-[57px] sm:top-[65px] z-40 -mx-3 sm:-mx-4 md:-mx-6 lg:-mx-10 px-3 sm:px-4 md:px-6 lg:px-10 py-3 sm:py-4 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-[#e6dddd]/50 dark:border-[#3a2a2a]/50">
          <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-1 no-scrollbar mask-gradient -mx-1 px-1">
            {videoCategories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                disabled={loading}
                className={`flex h-8 sm:h-9 shrink-0 items-center justify-center gap-x-1 sm:gap-x-2 rounded-full pl-3 sm:pl-5 pr-3 sm:pr-5 shadow-sm transition-all active:scale-95 touch-manipulation text-xs sm:text-sm ${activeCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-white dark:bg-[#332222] border border-[#e6dddd] dark:border-[#443333] text-[#181010] dark:text-gray-200 hover:bg-[#eee] dark:hover:bg-[#443333]'
                  } disabled:opacity-50`}
              >
                <p className="font-medium leading-normal whitespace-nowrap">{category}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-text-sub dark:text-gray-400 text-xs sm:text-sm">
            Showing <span className="font-bold text-text-main dark:text-white">{displayedVideos.length}</span> of <span className="font-bold text-text-main dark:text-white">{filteredVideos.length}</span> video{filteredVideos.length !== 1 ? 's' : ''}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {/* Videos Grid - Mobile: 2 columns, Desktop: 4 columns */}
        {loading ? (
          // Loading skeletons
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 pb-6 sm:pb-10">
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
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 pb-6 sm:pb-10">
              {displayedVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
            
            {/* Load More Button */}
            {hasMore && (
              <div className="flex justify-center pb-6 sm:pb-10">
                <button
                  onClick={handleLoadMore}
                  className="flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg bg-white dark:bg-neutral-800 border-2 border-primary text-primary font-bold text-sm sm:text-base hover:bg-primary hover:text-white transition-all duration-300 touch-manipulation active:scale-95"
                >
                  <span>Load More Videos</span>
                  <span className="material-symbols-outlined">expand_more</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12 sm:py-16">
            <span className="material-symbols-outlined text-4xl sm:text-6xl text-text-sub/30 mb-3 sm:mb-4">search_off</span>
            <h3 className="text-lg sm:text-xl font-bold text-text-main dark:text-white mb-2">No videos found</h3>
            <p className="text-text-sub dark:text-gray-400 mb-3 sm:mb-4 text-sm sm:text-base">
              {searchQuery 
                ? `No results for "${searchQuery}"`
                : `No videos in ${activeCategory} category`
              }
            </p>
            <button 
              onClick={() => {handleSearchChange(''); handleCategoryChange('All');}}
              className="text-primary font-bold hover:underline text-sm sm:text-base touch-manipulation"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
