// YouTube API Service
// Fetches video details from YouTube Data API v3

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

interface YouTubeVideoSnippet {
  title: string;
  description: string;
  thumbnails: {
    high: { url: string };
    medium: { url: string };
    default: { url: string };
  };
  publishedAt: string;
}

interface YouTubeVideoContentDetails {
  duration: string;
}

interface YouTubeVideo {
  id: string;
  snippet: YouTubeVideoSnippet;
  contentDetails: YouTubeVideoContentDetails;
  statistics?: {
    viewCount: string;
  };
}

interface VideoData {
  id: string;
  videoId: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  publishedAt: string;
  viewCount?: string;
}

// Remove hashtags from text
function removeHashtags(text: string): string {
  return text.replace(/#[\w\u0900-\u097F]+/g, '').replace(/\s+/g, ' ').trim();
}

// Parse YouTube duration (PT1H30M15S -> 1:30:15)
function parseDuration(duration: string): string {
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '0:00';
  
  const hours = parseInt(match[1] || '0');
  const minutes = parseInt(match[2] || '0');
  const seconds = parseInt(match[3] || '0');
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Cache for video data (1 hour)
let videoCache: VideoData[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

export async function fetchVideoDetails(videoIds: string[]): Promise<VideoData[]> {
  // Check cache
  if (videoCache && Date.now() - cacheTimestamp < CACHE_DURATION) {
    console.log('Using cached video data');
    return videoCache;
  }

  if (!API_KEY) {
    throw new Error('YouTube API key not configured');
  }

  try {
    // Split into chunks of 50 (API limit)
    const chunks = [];
    for (let i = 0; i < videoIds.length; i += 50) {
      chunks.push(videoIds.slice(i, i + 50));
    }

    const allVideos: VideoData[] = [];

    for (const chunk of chunks) {
      const idsString = chunk.join(',');
      const url = `${BASE_URL}/videos?part=snippet,contentDetails,statistics&id=${idsString}&key=${API_KEY}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }

      const videos: VideoData[] = data.items.map((item: YouTubeVideo) => ({
        id: item.id,
        videoId: item.id,
        title: removeHashtags(item.snippet.title),
        description: removeHashtags(item.snippet.description).substring(0, 150) + (item.snippet.description.length > 150 ? '...' : ''),
        thumbnail: item.snippet.thumbnails.high?.url || item.snippet.thumbnails.medium?.url || item.snippet.thumbnails.default.url,
        duration: parseDuration(item.contentDetails.duration),
        publishedAt: item.snippet.publishedAt,
        viewCount: item.statistics?.viewCount,
      }));

      allVideos.push(...videos);
    }

    // Sort by published date (newest first)
    allVideos.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    // Update cache
    videoCache = allVideos;
    cacheTimestamp = Date.now();

    return allVideos;
  } catch (error) {
    console.error('Error fetching YouTube videos:', error);
    throw error;
  }
}

// Get single video detail (for real-time updates)
export async function fetchSingleVideo(videoId: string): Promise<VideoData | null> {
  try {
    const videos = await fetchVideoDetails([videoId]);
    return videos[0] || null;
  } catch (error) {
    console.error('Error fetching single video:', error);
    return null;
  }
}

// Clear cache (useful for manual refresh)
export function clearVideoCache(): void {
  videoCache = null;
  cacheTimestamp = 0;
}

// Check if cache is valid
export function isCacheValid(): boolean {
  return !!videoCache && Date.now() - cacheTimestamp < CACHE_DURATION;
}
