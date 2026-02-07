import React, { useState } from 'react';
import type { Video } from '../types';

interface VideoPlayerProps {
  video: Video;
  className?: string;
  autoPlay?: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  video, 
  className = '',
  autoPlay = false 
}) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [imageError, setImageError] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`;

  return (
    <div className={`relative w-full aspect-video overflow-hidden shadow-md sm:shadow-lg bg-black group ${className}`}>
      {isPlaying ? (
        <iframe
          title={video.title}
          src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
          className="w-full h-full"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <>
          {imageError ? (
            <div 
              className="w-full h-full bg-gradient-to-br from-primary/80 to-primary cursor-pointer relative touch-manipulation"
              onClick={() => setIsPlaying(true)}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white p-4">
                  <span className="material-symbols-outlined text-4xl sm:text-5xl mb-2">play_circle</span>
                  <p className="text-sm sm:text-base font-bold">Click to Play</p>
                </div>
              </div>
            </div>
          ) : (
            <img
              src={thumbnailUrl}
              alt={video.title}
              className="w-full h-full object-cover cursor-pointer touch-manipulation"
              onClick={() => setIsPlaying(true)}
              onError={() => setImageError(true)}
              loading="lazy"
            />
          )}
          
          {/* Play Button Overlay */}
          <div 
            className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center cursor-pointer touch-manipulation"
            onClick={() => setIsPlaying(true)}
          >
            <div className="size-12 sm:size-14 md:size-16 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-2xl backdrop-blur-sm group-hover:scale-110 transition-transform touch-manipulation">
              <span className="material-symbols-outlined text-2xl sm:text-3xl md:text-4xl ml-0.5 sm:ml-1">play_arrow</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default VideoPlayer;
