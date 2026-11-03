/**
 * Video Testimonials & Reviews Dataset for YTC (YouGo Travel Company)
 * Managed later via the Admin Panel.
 *
 * Each item contains customer verification details, destination trip,
 * and standard YouTube / Shorts video links.
 */

export interface VideoReview {
  id: string | number;
  customerName: string;
  city: string;
  tripName: string;
  youtubeUrl: string;
  rating?: number; // 1 to 5 (optional)
  isActive: boolean;
  order: number;
  caption?: string; // Short quote / highlight (optional)
  quote?: string;
  customThumbnail?: string; // Optional custom cover image (optional)
  coverImage?: string;
  isVerified?: boolean;
}

/**
 * PLACEHOLDER ITEMS - Real embeddable travel YouTube videos for demo
 * (Admin panel will manage this later)
 */
export const VIDEO_REVIEWS: VideoReview[] = [
  {
    id: "vid-1",
    customerName: "Rahul Sharma",
    city: "Gwalior",
    tripName: "Goa Beach Holiday",
    youtubeUrl: "https://www.youtube.com/shorts/RBJuFF0MF2M",
    rating: 5,
    isActive: true,
    isVerified: true,
    order: 1,
    caption: "Breathtaking private cab transfers & North Goa beachfront stay planned by YTC!",
    customThumbnail: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "vid-2",
    customerName: "Priya Verma",
    city: "Bhopal",
    tripName: "Kerala Backwaters Trip",
    youtubeUrl: "https://www.youtube.com/shorts/JWQeO5T8DPs",
    rating: 5,
    isActive: true,
    isVerified: true,
    order: 2,
    caption: "The Alleppey houseboat experience & Munnar tea hills were completely hassle-free.",
    customThumbnail: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "vid-3",
    customerName: "Amit Patel",
    city: "Ahmedabad",
    tripName: "Kashmir Paradise Tour",
    youtubeUrl: "https://www.youtube.com/shorts/LIVCWqAk_ls",
    rating: 5,
    isActive: true,
    isVerified: true,
    order: 3,
    caption: "Dal Lake shikara ride and snowy Gulmarg gondola. 10/10 coordination by YTC team!",
    customThumbnail: "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "vid-4",
    customerName: "Sneha Kulkarni",
    city: "Pune",
    tripName: "Manali Snow Vacation",
    youtubeUrl: "https://www.youtube.com/shorts/SJd1DN9Jjuw",
    rating: 5,
    isActive: true,
    isVerified: true,
    order: 4,
    caption: "Rohtang Pass snow activities and Solang valley adventures. Highly recommended!",
    customThumbnail: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80",
  },
];

/**
 * Returns only active video reviews, sorted by `order` ascending
 */
export function getActiveVideoReviews(): VideoReview[] {
  return VIDEO_REVIEWS.filter((item) => item.isActive).sort(
    (a, b) => a.order - b.order
  );
}

export default VIDEO_REVIEWS;
