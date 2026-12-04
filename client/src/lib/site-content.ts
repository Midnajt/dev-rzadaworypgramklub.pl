import type { Photo } from "react-photo-album";
import type { NewsListing, NewsPost } from "@/content/news";

export const NEWS_MIN_DATE = "2025-01-01";

export type SiteContent = {
  photos: Photo[];
  posts: NewsPost[];
  archive: NewsListing[];
};

export type SiteContentStatus = "loading" | "ready" | "error";

export const emptySiteContent: SiteContent = {
  photos: [],
  posts: [],
  archive: [],
};

export function contentUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

export function newsImageUrl(file: string): string {
  return contentUrl(`content/news/${file}`);
}

function isSafeFileName(name: string): boolean {
  return /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name);
}

function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function isSlug(value: string): boolean {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

async function fetchJson(path: string): Promise<unknown | undefined> {
  try {
    const response = await fetch(contentUrl(path), { cache: "no-store" });
    if (!response.ok) return undefined;
    return await response.json();
  } catch {
    return undefined;
  }
}

function parseGallery(raw: unknown): { file: string; alt: string }[] {
  if (!raw || typeof raw !== "object") return [];
  const photos = (raw as { photos?: unknown }).photos;
  if (!Array.isArray(photos)) return [];
  const out: { file: string; alt: string }[] = [];
  for (const item of photos) {
    if (!item || typeof item !== "object") continue;
    const file = asString((item as { file?: unknown }).file);
    const alt = asString((item as { alt?: unknown }).alt);
    if (!file || !alt || !isSafeFileName(file)) continue;
    out.push({ file, alt });
  }
  return out;
}

function loadImageSize(src: string): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function loadGalleryPhotos(entries: { file: string; alt: string }[]): Promise<Photo[]> {
  const loaded = await Promise.all(
    entries.map(async (entry) => {
      const src = contentUrl(`content/gallery/${entry.file}`);
      const size = await loadImageSize(src);
      if (!size || size.width < 1 || size.height < 1) return null;
      const photo: Photo = {
        key: entry.file,
        src,
        width: size.width,
        height: size.height,
        alt: entry.alt,
        label: entry.alt,
      };
      return photo;
    }),
  );
  return loaded.filter((photo): photo is Photo => photo !== null);
}

function parseAttachment(raw: unknown): NewsPost["attachment"] | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const label = asString((raw as { label?: unknown }).label);
  const href = asString((raw as { href?: unknown }).href);
  if (!label || !href) return undefined;
  return { label, href };
}

function parsePost(raw: unknown): NewsPost | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const record = raw as Record<string, unknown>;
  const slug = asString(record.slug);
  const date = asString(record.date);
  const title = asString(record.title);
  const excerpt = asString(record.excerpt);
  if (!slug || !date || !title || !excerpt) return undefined;
  if (!isIsoDate(date) || date < NEWS_MIN_DATE || !isSlug(slug)) return undefined;
  const paragraphs = Array.isArray(record.paragraphs)
    ? record.paragraphs.filter((item): item is string => typeof item === "string" && item.trim().length > 0).map((item) =>
        item.trim(),
      )
    : [];
  if (paragraphs.length === 0) return undefined;
  const post: NewsPost = { slug, date, title, excerpt, paragraphs };
  const image = asString(record.image);
  if (image && isSafeFileName(image)) post.image = image;
  const attachment = parseAttachment(record.attachment);
  if (attachment) post.attachment = attachment;
  return post;
}

function parseListing(raw: unknown): NewsListing | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const record = raw as Record<string, unknown>;
  const slug = asString(record.slug);
  const date = asString(record.date);
  const title = asString(record.title);
  if (!slug || !date || !title) return undefined;
  if (!isIsoDate(date) || date < NEWS_MIN_DATE || !isSlug(slug)) return undefined;
  return { slug, date, title };
}

function parsePosts(raw: unknown): NewsPost[] {
  if (!raw || typeof raw !== "object") return [];
  const posts = (raw as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) return [];
  return posts.flatMap((item) => {
    const post = parsePost(item);
    return post ? [post] : [];
  });
}

function parseArchive(raw: unknown): NewsListing[] {
  if (!raw || typeof raw !== "object") return [];
  const items = (raw as { items?: unknown }).items;
  if (!Array.isArray(items)) return [];
  return items.flatMap((item) => {
    const listing = parseListing(item);
    return listing ? [listing] : [];
  });
}

function byDateDesc<T extends { date: string; slug: string }>(a: T, b: T): number {
  return b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug, "pl");
}

export function findNewsPost(posts: NewsPost[], slug: string | undefined): NewsPost | undefined {
  if (!slug) return undefined;
  return posts.find((post) => post.slug === slug);
}

export type SiteManifest = {
  gallery: { file: string; alt: string }[];
  posts: NewsPost[];
  archive: NewsListing[];
};

export async function loadSiteManifest(): Promise<SiteManifest> {
  const [galleryRaw, newsRaw, archiveRaw] = await Promise.all([
    fetchJson("content/gallery/gallery.json"),
    fetchJson("content/news/news.json"),
    fetchJson("content/news/archive.json"),
  ]);
  if (galleryRaw === undefined && newsRaw === undefined && archiveRaw === undefined) {
    throw new Error("site content unavailable");
  }
  return {
    gallery: parseGallery(galleryRaw),
    posts: parsePosts(newsRaw).sort(byDateDesc),
    archive: parseArchive(archiveRaw).sort(byDateDesc),
  };
}

export { loadGalleryPhotos };
