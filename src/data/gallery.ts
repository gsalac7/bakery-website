// Photos are picked up automatically from src/assets/gallery/.
// Name files descriptively: "banana-bread-loaf.jpg" becomes the alt text "Banana bread loaf".
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}",
  { eager: true }
);

const altFromPath = (path: string) => {
  const base = path.split("/").pop()!.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
  return base.charAt(0).toUpperCase() + base.slice(1);
};

export const galleryImages = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, mod]) => ({ src: mod.default, alt: altFromPath(path) }));
