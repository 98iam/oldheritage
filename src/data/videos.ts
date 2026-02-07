import type { Video } from '../types';

// Video IDs - Just add new YouTube video IDs here!
// Titles, descriptions, and thumbnails will auto-fetch from YouTube API
export const videoIds: string[] = [
  'nF69hz0p5sA',
  'e-dTHIYR-4E',
  'siv4774bQ3o',
  'tck_-PTgeOE',
  'tAwwhE7KeMg',
  'd-l8G1C0OdU',
  '0k2sa6GP1fQ',
  'KriT6SWrGFk',
  'U5BjtBTlv30',
  'wKrZKq3pVVE',
  'dN2drFPOKQ4',
  'dp6qLtRacyg',
  'AHaGd-14RYA',
  'igFIXBE2dRA',
  'X7uayquaymA',
  'xIbJZM8c8Fs',
  'goWYwk6OvvA',
  'ZJz8STqFcy0',
  'vTkoEuFcHfg',
  'wAO-QELn3vY',
  'AWEJc-pDhoU',
  'Y_wyEOZLW24',
  'YkGs6sGBAho',
  '27NIyB-Iqgg',
  'VGchK3WCVOo',
  'O67uWhee-6E',
  'q_hwHrrZj28',
  '2VbBzsvL4Lc',
  'JjT4t1cg0JE',
  '20W28vqKUNg',
  'BkgFeludmCo',
  'JzMF1zQnoT0',
  'd52pgwwtYPs',
  'uC--5CcxVt0',
  'TddsU5zQRi0',
  'uIgd-zz9Q4E',
  'HYOvd7MLVTU',
  'Dg1RKXQsZJk',
  '6NepLLKZu78',
  'MpCehPc9TSM',
  'e8qxafFPlBE',
  'ONAm_0uNwt0',
  'IcVFA1TnXFI',
  '4JD09iTChRA',
  'hH-aSTYpZ5I',
  'lLG8qxKieC8',
  'YnES4XR5hgE',
  '4f-rEMEzh-s',
  'jo7Q-NaYexM',
  'oAqJ4BULsnE',
];

// Re-export API functions
export { fetchVideoDetails, fetchSingleVideo, clearVideoCache, isCacheValid } from '../services/youtubeApi';

// Legacy functions for backward compatibility
export const getVideoById = (id: string, videos: Video[]): Video | undefined => {
  return videos.find(video => video.id === id);
};

export const getVideoByMonumentId = (monumentId: string, videos: Video[]): Video | undefined => {
  return videos.find(video => video.monumentId === monumentId);
};

export const searchVideos = (query: string, videos: Video[]): Video[] => {
  const lowercaseQuery = query.toLowerCase();
  return videos.filter(video => 
    video.title.toLowerCase().includes(lowercaseQuery) ||
    video.description.toLowerCase().includes(lowercaseQuery)
  );
};

export const getVideosByCategory = (category: string, videos: Video[]): Video[] => {
  const lowercaseCategory = category.toLowerCase();
  return videos.filter(video => 
    video.title.toLowerCase().includes(lowercaseCategory) ||
    video.description.toLowerCase().includes(lowercaseCategory)
  );
};

export const getRecentVideos = (videos: Video[], count: number = 6): Video[] => {
  return videos.slice(0, count);
};
