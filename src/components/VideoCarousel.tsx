import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Video } from '../types';

interface VideoCarouselProps {
  videos: Video[];
  autoPlayInterval?: number;
}

// Fallback gradient backgrounds for when thumbnails don't load
const fallbackGradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
];

export const VideoCarousel: React.FC<VideoCarouselProps> = ({ 
  videos, 
  autoPlayInterval = 5000 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState<boolean[]>(new Array(videos.length).fill(false));
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const minSwipeDistance = 50;

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? videos.length - 1 : prevIndex - 1
    );
  }, [videos.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => 
      prevIndex === videos.length - 1 ? 0 : prevIndex + 1
    );
  }, [videos.length]);

  const handleImageError = (index: number) => {
    setImageError(prev => {
      const newErrors = [...prev];
      newErrors[index] = true;
      return newErrors;
    });
  };

  // Touch handlers for swipe
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;

    const interval = setInterval(() => {
      goToNext();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered, goToNext, autoPlayInterval]);

  const currentVideo = videos[currentIndex];
  const hasError = imageError[currentIndex];
  const thumbnailUrl = `https://img.youtube.com/vi/${currentVideo.videoId}/hqdefault.jpg`;
  const fallbackBackground = fallbackGradients[currentIndex % fallbackGradients.length];

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-video sm:aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden shadow-xl sm:shadow-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Background Image or Fallback */}
      {hasError ? (
        <div 
          className="absolute inset-0 transition-all duration-500 ease-in-out"
          style={{ 
            background: fallbackBackground,
            transform: 'scale(1.05)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
        </div>
      ) : (
        <>
          <img
            src={thumbnailUrl}
            alt={currentVideo.title}
            className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out transform scale-105"
            onError={() => handleImageError(currentIndex)}
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
        </>
      )}

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 md:p-8 lg:p-12">
        {/* Video Number Badge */}
        <div className="absolute top-3 sm:top-4 md:top-6 right-3 sm:right-4 md:right-6 bg-primary/90 text-white px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold backdrop-blur-sm">
          {currentIndex + 1} / {videos.length}
        </div>

        {/* Video Info */}
        <div className="transform transition-all duration-300">
          <h2 className="text-white text-lg sm:text-xl md:text-2xl lg:text-4xl font-serif font-bold mb-2 sm:mb-3 leading-tight drop-shadow-lg line-clamp-2">
            {currentVideo.title}
          </h2>
          <p className="text-gray-200 text-xs sm:text-sm md:text-base lg:text-lg mb-3 sm:mb-4 max-w-2xl line-clamp-2 drop-shadow-md hidden sm:block">
            {currentVideo.description}
          </p>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a 
              href={`https://www.youtube.com/watch?v=${currentVideo.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-primary hover:bg-primary-light text-white rounded-lg font-bold text-xs sm:text-sm md:text-base transition-all duration-300 transform hover:scale-105 active:scale-95 touch-manipulation"
            >
              <span className="material-symbols-outlined text-base sm:text-lg md:text-xl">play_arrow</span>
              <span className="hidden sm:inline">Watch Now</span>
              <span className="sm:hidden">Watch</span>
            </a>
            
            {currentVideo.monumentId && (
              <Link 
                to={`/monument/${currentVideo.monumentId}`}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 bg-white/20 hover:bg-white/30 text-white rounded-lg font-bold text-xs sm:text-sm md:text-base backdrop-blur-sm transition-all duration-300 active:scale-95 touch-manipulation"
              >
                <span className="material-symbols-outlined text-base sm:text-lg md:text-xl">info</span>
                <span className="hidden sm:inline">Learn More</span>
                <span className="sm:hidden">Info</span>
              </Link>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 sm:h-1.5 bg-white/20">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-linear"
            style={{ 
              width: isHovered ? '0%' : '100%',
              transitionDuration: isHovered ? '0ms' : `${autoPlayInterval}ms`
            }}
          />
        </div>
      </div>

      {/* Navigation Arrows - Desktop Only */}
      <button
        onClick={goToPrevious}
        className="hidden sm:flex absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-2 md:p-3 rounded-full bg-black/40 hover:bg-black/60 text-white opacity-0 hover:opacity-100 focus:opacity-100 transition-all duration-300 backdrop-blur-sm touch-manipulation"
        aria-label="Previous video"
      >
        <span className="material-symbols-outlined text-xl md:text-2xl">chevron_left</span>
      </button>

      <button
        onClick={goToNext}
        className="hidden sm:flex absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-2 md:p-3 rounded-full bg-black/40 hover:bg-black/60 text-white opacity-0 hover:opacity-100 focus:opacity-100 transition-all duration-300 backdrop-blur-sm touch-manipulation"
        aria-label="Next video"
      >
        <span className="material-symbols-outlined text-xl md:text-2xl">chevron_right</span>
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
        {videos.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 sm:h-2.5 rounded-full transition-all duration-300 touch-manipulation ${
              index === currentIndex 
                ? 'bg-primary w-4 sm:w-6 md:w-8' 
                : 'bg-white/50 hover:bg-white/80 w-2 sm:w-2.5'
            }`}
            aria-label={`Go to video ${index + 1}`}
          />
        ))}
      </div>

      {/* Auto-play Toggle - Desktop Only */}
      <button
        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
        className="hidden sm:flex absolute top-3 md:top-6 left-3 md:left-6 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white opacity-0 hover:opacity-100 focus:opacity-100 transition-all duration-300 backdrop-blur-sm touch-manipulation"
        aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
      >
        <span className="material-symbols-outlined text-lg md:text-xl">
          {isAutoPlaying ? 'pause' : 'play_arrow'}
        </span>
      </button>
    </div>
  );
};

export default VideoCarousel;
