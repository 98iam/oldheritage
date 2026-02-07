import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getVideoDetail } from '../data/videoDetails';
import { videoIds, fetchVideoDetails } from '../data/videos';
import type { Video } from '../types';

// Create a mapping from vid1, vid2... to actual YouTube IDs
const videoIdMap: Record<string, string> = {};
videoIds.forEach((id, index) => {
  videoIdMap[`vid${index + 1}`] = id;
});

const VideoDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'architecture' | 'location'>('overview');

  // Find video by ID
  useEffect(() => {
    const loadVideo = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        
        // Get the YouTube video ID from the mapping
        // id can be 'vid1' or the actual YouTube ID
        const youtubeId = videoIdMap[id] || id;
        
        // Fetch details for this specific video
        const allVideos = await fetchVideoDetails([youtubeId]);
        const foundVideo = allVideos[0];
        
        if (foundVideo) {
          setVideo({
            id: id, // Keep the original URL id (vid1, vid2, etc.)
            videoId: foundVideo.videoId,
            title: foundVideo.title,
            description: foundVideo.description,
            duration: foundVideo.duration,
          });
        }
      } catch (error) {
        console.error('Error loading video:', error);
      } finally {
        setLoading(false);
      }
    };

    loadVideo();
  }, [id]);

  // Get extended details
  const details = video ? getVideoDetail(video.videoId) : null;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <div className="animate-pulse space-y-4 w-full max-w-4xl">
          <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
          <div className="h-8 bg-neutral-200 dark:bg-neutral-800 rounded w-3/4" />
          <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded w-full" />
        </div>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-4">
        <span className="material-symbols-outlined text-6xl text-text-sub/30 mb-4">error</span>
        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-2">Video not found</h2>
        <p className="text-text-sub dark:text-gray-400 mb-4">ID: {id}</p>
        <Link to="/" className="text-primary font-bold hover:underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-background-light dark:bg-background-dark">
      {/* Video Player Section */}
      <div className="w-full bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="aspect-video w-full">
            <iframe
              src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1`}
              title={video.title}
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button & Breadcrumb */}
        <div className="flex items-center gap-2 mb-6">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-text-sub hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-text-main dark:text-white mb-4">
          {details?.fullTitle || video.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-text-sub dark:text-gray-400">
          {video.duration && (
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">schedule</span>
              {video.duration}
            </span>
          )}
          {details && (
            <>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">location_on</span>
                {details.location.address.split(',')[0]}
              </span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">account_balance</span>
                Heritage Site
              </span>
            </>
          )}
        </div>

        {/* Tabs */}
        {details && (
          <div className="border-b border-[#e7dada] dark:border-[#3a2a2a] mb-6">
            <div className="flex gap-6 overflow-x-auto">
              {[
                { id: 'overview', label: 'Overview', icon: 'info' },
                { id: 'history', label: 'History', icon: 'history' },
                { id: 'architecture', label: 'Architecture', icon: 'account_balance' },
                { id: 'location', label: 'Location', icon: 'location_on' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'overview' | 'history' | 'architecture' | 'location')}
                  className={`flex items-center gap-2 pb-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === tab.id
                      ? 'text-primary border-primary'
                      : 'text-text-sub dark:text-gray-400 border-transparent hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          {!details ? (
            // Simple view for videos without extended details
            <div>
              <p className="text-text-sub dark:text-gray-400 leading-relaxed">
                {video.description}
              </p>
              <div className="mt-8 p-6 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
                <p className="text-sm text-text-sub dark:text-gray-400 text-center">
                  Detailed information coming soon for this heritage site.
                </p>
              </div>
            </div>
          ) : (
            // Detailed view with tabs
            <div className="space-y-6">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-text-main dark:text-white mb-3">Introduction</h2>
                    <p className="text-text-sub dark:text-gray-400 leading-relaxed">
                      {details.introduction}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-neutral-100 dark:bg-neutral-800 p-6 rounded-xl">
                      <h3 className="font-bold text-text-main dark:text-white mb-2 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">schedule</span>
                        Best Time to Visit
                      </h3>
                      <p className="text-sm text-text-sub dark:text-gray-400">
                        {details.location.bestTimeToVisit}
                      </p>
                    </div>
                    <div className="bg-neutral-100 dark:bg-neutral-800 p-6 rounded-xl">
                      <h3 className="font-bold text-text-main dark:text-white mb-2 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">info</span>
                        Visitor Information
                      </h3>
                      <p className="text-sm text-text-sub dark:text-gray-400">
                        {details.visitorInfo}
                      </p>
                    </div>
                  </div>

                  {details.tags.length > 0 && (
                    <div>
                      <h3 className="font-bold text-text-main dark:text-white mb-3">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {details.tags.map((tag) => (
                          <span 
                            key={tag}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'history' && (
                <div>
                  <h2 className="text-xl font-bold text-text-main dark:text-white mb-3">History & Origins</h2>
                  <p className="text-text-sub dark:text-gray-400 leading-relaxed whitespace-pre-line">
                    {details.history}
                  </p>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div>
                  <h2 className="text-xl font-bold text-text-main dark:text-white mb-3">Architecture & Design</h2>
                  <div className="text-text-sub dark:text-gray-400 leading-relaxed whitespace-pre-line">
                    {details.architecture.split('\n\n').map((paragraph, idx) => (
                      <p key={idx} className="mb-4">
                        {paragraph.startsWith('**') ? (
                          <span className="font-bold text-text-main dark:text-white">
                            {paragraph.replace(/\*\*/g, '')}
                          </span>
                        ) : (
                          paragraph
                        )}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'location' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-bold text-text-main dark:text-white mb-3">Location</h2>
                    <div className="bg-neutral-100 dark:bg-neutral-800 p-6 rounded-xl">
                      <h3 className="font-bold text-text-main dark:text-white mb-2">Address</h3>
                      <p className="text-text-sub dark:text-gray-400">{details.location.address}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-neutral-100 dark:bg-neutral-800 p-6 rounded-xl">
                      <h3 className="font-bold text-text-main dark:text-white mb-2 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">directions_bus</span>
                        How to Reach
                      </h3>
                      <p className="text-sm text-text-sub dark:text-gray-400">
                        {details.location.nearestTransport}
                      </p>
                    </div>
                    <div className="bg-neutral-100 dark:bg-neutral-800 p-6 rounded-xl">
                      <h3 className="font-bold text-text-main dark:text-white mb-2 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">wb_sunny</span>
                        Best Time to Visit
                      </h3>
                      <p className="text-sm text-text-sub dark:text-gray-400">
                        {details.location.bestTimeToVisit}
                      </p>
                    </div>
                  </div>

                  {/* Map Placeholder */}
                  <div className="aspect-video bg-neutral-200 dark:bg-neutral-800 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <span className="material-symbols-outlined text-4xl text-text-sub/30 mb-2">map</span>
                      <p className="text-sm text-text-sub dark:text-gray-400">Map view coming soon</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Related Videos Section */}
        <div className="mt-12 pt-8 border-t border-[#e7dada] dark:border-[#3a2a2a]">
          <h2 className="text-xl font-bold text-text-main dark:text-white mb-6">More Videos</h2>
          <Link 
            to="/explore"
            className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
          >
            Browse all videos
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VideoDetail;
