import React from 'react';
import { Link } from 'react-router-dom';
import type { Video } from '../types';
import VideoPlayer from './VideoPlayer';

interface VideoCardProps {
  video: Video;
  showLink?: boolean;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, showLink = true }) => {
  return (
    <div className="flex flex-col gap-2 sm:gap-3 group">
      {/* Thumbnail with link to video detail */}
      <Link to={`/video/${video.id}`} className="block relative overflow-hidden rounded-lg sm:rounded-xl">
        <VideoPlayer video={video} className="rounded-lg sm:rounded-xl" />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <span className="material-symbols-outlined text-white opacity-0 group-hover:opacity-100 text-4xl transition-opacity">
            play_circle
          </span>
        </div>
      </Link>
      
      <div className="px-0.5 sm:px-1">
        <h3 className="text-text-main dark:text-white text-sm sm:text-base font-bold font-serif leading-tight line-clamp-2">
          {showLink ? (
            <Link 
              to={`/video/${video.id}`}
              className="hover:text-primary transition-colors"
            >
              {video.title}
            </Link>
          ) : (
            video.title
          )}
        </h3>
        <p className="text-text-sub dark:text-gray-400 text-xs mt-0.5 sm:mt-1 line-clamp-2 hidden sm:block">{video.description}</p>
        {video.duration && (
          <p className="text-text-sub/70 dark:text-gray-500 text-xs mt-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">schedule</span>
            {video.duration}
          </p>
        )}
      </div>
    </div>
  );
};

export default VideoCard;
