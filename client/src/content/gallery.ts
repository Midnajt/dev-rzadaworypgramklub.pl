import type { Photo } from "react-photo-album";

import { galleryAlt } from "@/content/gallery-alt";

type Picture = {
  img: { src: string; w: number; h: number };
};

const pictures = import.meta.glob<Picture>("../../../custom-assets/galeria/*.{jpg,jpeg,png}", {
  query: { w: "1600", withoutEnlargement: "true", format: "webp", as: "picture" },
  import: "default",
  eager: true,
});

function galleryOrder(file: string): number {
  const stem = file.replace(/\.[^.]+$/, "");
  const n = Number.parseInt(stem, 10);
  return Number.isFinite(n) ? n : Number.MAX_SAFE_INTEGER;
}

function altFor(file: string): string {
  const stem = file.replace(/\.[^.]+$/, "");
  return galleryAlt[stem] ?? stem;
}

/** Photos from custom-assets/galeria (`01.jpg` …), resized by vite-imagetools. The program logo is not a photo. */
export const galleryPhotos: Photo[] = Object.entries(pictures)
  .filter(([path]) => !path.endsWith("rzadowy-program-klub-logo.png"))
  .sort(([a], [b]) => {
    const fa = a.split("/").pop() ?? a;
    const fb = b.split("/").pop() ?? b;
    return galleryOrder(fa) - galleryOrder(fb);
  })
  .map(([path, picture]) => {
    const file = path.split("/").pop() ?? path;
    const alt = altFor(file);
    return {
      key: file,
      src: picture.img.src,
      width: picture.img.w,
      height: picture.img.h,
      alt,
      label: alt,
    };
  });
