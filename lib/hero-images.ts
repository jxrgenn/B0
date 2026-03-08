/**
 * Shared hero image URLs that load reliably. Use these anywhere images are needed
 * (hero center, Why Choose, technology section, tour cards, etc.).
 */
export const HERO_IMAGE_URLS = [
  "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=1000",
  "https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=1000",
  "https://images.unsplash.com/photo-1533873984035-25970ab07461?q=80&w=1000",
  "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=1000",
] as const;

export const HERO_IMAGES = [
  { src: HERO_IMAGE_URLS[0], alt: "Mountain hiking adventure", position: "left" as const, span: 1 },
  { src: HERO_IMAGE_URLS[1], alt: "Camping under stars", position: "left" as const, span: 1 },
  { src: HERO_IMAGE_URLS[2], alt: "Forest exploration", position: "right" as const, span: 1 },
  { src: HERO_IMAGE_URLS[3], alt: "Lake camping view", position: "right" as const, span: 1 },
];
