import { manifest } from "./manifest.js";

export const galleryItems = manifest.map((item) => ({
  ...item,
  alt: item.caption || `Fab Interiors project ${item.id + 1}`,
}));

export const heroMedia = {
  image: "/media/hero/hero-bg.jpg",
  video: "/media/gallery/ig-12.mp4",
};

export const instagramItems = galleryItems.slice(0, 8);
