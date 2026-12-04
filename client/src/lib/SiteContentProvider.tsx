import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { NewsPost } from "@/content/news";
import {
  emptySiteContent,
  findNewsPost,
  loadGalleryPhotos,
  loadSiteManifest,
  type SiteContent,
  type SiteContentStatus,
} from "@/lib/site-content";

type SiteContentContextValue = SiteContent & {
  status: SiteContentStatus;
  photosReady: boolean;
  findPost: (slug: string | undefined) => NewsPost | undefined;
};

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<SiteContentStatus>("loading");
  const [photosReady, setPhotosReady] = useState(false);
  const [data, setData] = useState<SiteContent>(emptySiteContent);

  useEffect(() => {
    let cancelled = false;
    loadSiteManifest()
      .then(async (manifest) => {
        if (cancelled) return;
        setData({
          photos: [],
          posts: manifest.posts,
          archive: manifest.archive,
        });
        setStatus("ready");
        const photos = await loadGalleryPhotos(manifest.gallery);
        if (cancelled) return;
        setData({
          photos,
          posts: manifest.posts,
          archive: manifest.archive,
        });
        setPhotosReady(true);
      })
      .catch(() => {
        if (cancelled) return;
        setData(emptySiteContent);
        setStatus("error");
        setPhotosReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<SiteContentContextValue>(
    () => ({
      ...data,
      status,
      photosReady,
      findPost: (slug) => findNewsPost(data.posts, slug),
    }),
    [data, status, photosReady],
  );

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent(): SiteContentContextValue {
  const value = useContext(SiteContentContext);
  if (!value) {
    throw new Error("useSiteContent must be used within SiteContentProvider");
  }
  return value;
}
