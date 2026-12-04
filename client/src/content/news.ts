export type NewsPost = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  image?: string;
  attachment?: { label: string; href: string };
};

export type NewsListing = {
  slug: string;
  date: string;
  title: string;
};

/** In-page target on the news list (`#/aktualnosci/archiwum`). Not a post slug. */
export const newsArchiveAnchor = "archiwum";

/** Article heading (`#/aktualnosci/{slug}/wpis`). Same scroll path as other in-page anchors. */
export const newsPostAnchor = "wpis";

export function newsYear(date: string): string {
  return date.slice(0, 4);
}
