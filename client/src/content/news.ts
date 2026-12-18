export type NewsPost = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  image?: string;
  attachment?: { label: string; href: string };
};

/** Article heading (`#/aktualnosci/{slug}/wpis`). Same scroll path as other in-page anchors. */
export const newsPostAnchor = "wpis";
