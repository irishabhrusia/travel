/**
 * Universal Video & YouTube/Instagram Helper Utilities for YTC
 * Extracts video IDs from YouTube formats, Instagram Reels & Posts, Vimeo,
 * and direct MP4 videos. Generates responsive embed URLs and reliable thumbnails.
 */

export interface VideoInfo {
  platform: "youtube" | "instagram" | "vimeo" | "direct";
  videoId: string;
  isShort: boolean;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
  embedUrl: string;
}

// Backwards-compatibility alias
export type YouTubeInfo = VideoInfo;

/**
 * Extracts standard 11-character YouTube video ID from any valid YouTube URL format:
 * - youtube.com/watch?v=VIDEO_ID
 * - youtu.be/VIDEO_ID
 * - youtube.com/shorts/VIDEO_ID
 * - youtube.com/embed/VIDEO_ID
 * - handles query params (?si=..., &t=..., &feature=...)
 */
export function getYouTubeId(url: string | null | undefined): string | null {
  if (!url || typeof url !== "string") return null;

  const trimmed = url.trim();

  // 1. YouTube Shorts: youtube.com/shorts/{id}
  const shortsMatch = trimmed.match(
    /(?:youtube\.com|m\.youtube\.com)\/shorts\/([a-zA-Z0-9_-]{11})/i
  );
  if (shortsMatch && shortsMatch[1]) {
    return shortsMatch[1];
  }

  // 2. Short URL: youtu.be/{id}
  const youtuBeMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/i);
  if (youtuBeMatch && youtuBeMatch[1]) {
    return youtuBeMatch[1];
  }

  // 3. Embed URL: youtube.com/embed/{id} or youtube-nocookie.com/embed/{id}
  const embedMatch = trimmed.match(
    /(?:youtube\.com|youtube-nocookie\.com)\/embed\/([a-zA-Z0-9_-]{11})/i
  );
  if (embedMatch && embedMatch[1]) {
    return embedMatch[1];
  }

  // 4. Standard watch URL: youtube.com/watch?v={id}
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/i);
  if (watchMatch && watchMatch[1]) {
    return watchMatch[1];
  }

  // 5. Bare video ID string fallback
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

/**
 * Extracts Instagram Reel, Post, or TV ID and type:
 * - instagram.com/reel/{id}
 * - instagram.com/reels/{id}
 * - instagram.com/p/{id}
 * - instagram.com/tv/{id}
 */
export function getInstagramId(
  url: string | null | undefined
): { id: string; type: "reel" | "p" | "tv" } | null {
  if (!url || typeof url !== "string") return null;

  const trimmed = url.trim();
  const match = trimmed.match(
    /(?:instagram\.com|instagr\.am)\/(reel|reels|p|tv)\/([a-zA-Z0-9_-]+)/i
  );
  if (match && match[2]) {
    const rawType = match[1].toLowerCase();
    const type = rawType === "reels" ? "reel" : (rawType as "reel" | "p" | "tv");
    return { id: match[2], type };
  }
  return null;
}

/**
 * Detects whether the URL points to a vertical YouTube Short
 */
export function isYouTubeShort(url: string | null | undefined): boolean {
  if (!url || typeof url !== "string") return false;
  return /(?:youtube\.com|m\.youtube\.com)\/shorts\//i.test(url);
}

/**
 * High-resolution thumbnail (tries maxresdefault.jpg first)
 */
export function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

/**
 * Fallback reliable thumbnail (hqdefault.jpg exists on 100% of videos)
 */
export function getYouTubeFallbackThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

/**
 * Builds a privacy-friendly YouTube embed URL with autoplay & clean parameters
 */
export function getYouTubeEmbedUrl(videoId: string, autoplay: boolean = true): string {
  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    enablejsapi: "1",
  });
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

/**
 * Builds an official Instagram embed URL for reels, posts, or IGTV
 */
export function getInstagramEmbedUrl(
  id: string,
  type: "reel" | "p" | "tv" = "reel"
): string {
  return `https://www.instagram.com/${type}/${id}/embed/`;
}

/**
 * Universal video parser supporting YouTube, Instagram Reels/Posts, Vimeo, and Direct video
 */
export function parseVideoUrl(url: string | null | undefined): VideoInfo | null {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();

  // 1. YouTube
  const ytId = getYouTubeId(trimmed);
  if (ytId) {
    const isShort = isYouTubeShort(trimmed);
    return {
      platform: "youtube",
      videoId: ytId,
      isShort,
      thumbnailUrl: getYouTubeThumbnail(ytId),
      fallbackThumbnailUrl: getYouTubeFallbackThumbnail(ytId),
      embedUrl: getYouTubeEmbedUrl(ytId, true),
    };
  }

  // 2. Instagram (Reels, Posts, TV)
  const insta = getInstagramId(trimmed);
  if (insta) {
    return {
      platform: "instagram",
      videoId: insta.id,
      isShort: true, // Instagram Reels/Posts are vertical/square
      thumbnailUrl:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
      fallbackThumbnailUrl:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80",
      embedUrl: getInstagramEmbedUrl(insta.id, insta.type),
    };
  }

  // 3. Direct video (.mp4, .webm, .mov, Cloudinary, or local /videos/ path)
  if (
    /\.(mp4|webm|mov)(\?.*)?$/i.test(trimmed) ||
    trimmed.startsWith("/videos/") ||
    trimmed.includes("res.cloudinary.com")
  ) {
    const isVertical =
      trimmed.toLowerCase().includes("reel") ||
      trimmed.toLowerCase().includes("short") ||
      trimmed.toLowerCase().includes("vertical");
    return {
      platform: "direct",
      videoId: trimmed,
      isShort: isVertical,
      thumbnailUrl:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80",
      fallbackThumbnailUrl:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80",
      embedUrl: trimmed,
    };
  }

  // 4. Vimeo
  const vimeoMatch = trimmed.match(/(?:vimeo\.com\/)(\d+)/i);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      platform: "vimeo",
      videoId: vimeoMatch[1],
      isShort: false,
      thumbnailUrl:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80",
      fallbackThumbnailUrl:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80",
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  return null;
}

/**
 * Universal video parser alias for backward compatibility
 */
export function parseYouTubeVideo(url: string | null | undefined): VideoInfo | null {
  return parseVideoUrl(url);
}
