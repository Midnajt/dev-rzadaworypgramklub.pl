import { useCallback, useSyncExternalStore } from "react";

export type NavLogoSize = "sm" | "md" | "lg";

const STORAGE_KEY = "rpk-nav-logo-size";
const CHANGE_EVENT = "rpk-nav-logo-size-change";

export const NAV_LOGO_SIZES: Record<NavLogoSize, { logoHeight: string; headerHeight: string }> = {
  sm: { logoHeight: "3.25rem", headerHeight: "4.75rem" },
  md: { logoHeight: "4.25rem", headerHeight: "5.5rem" },
  lg: { logoHeight: "5.25rem", headerHeight: "6.25rem" },
};

export const LOGO_PREVIEW_BAR_HEIGHT = "2.75rem";

function isNavLogoSize(value: string | null): value is NavLogoSize {
  return value === "sm" || value === "md" || value === "lg";
}

function readSize(): NavLogoSize {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isNavLogoSize(stored)) return stored;
  } catch {
    /* private mode */
  }
  return "sm";
}

function applySizeToDocument(size: NavLogoSize) {
  const root = document.documentElement;
  const { logoHeight, headerHeight } = NAV_LOGO_SIZES[size];
  root.dataset.navLogoSize = size;
  root.style.setProperty("--nav-logo-h", logoHeight);
  root.style.setProperty("--header-h", headerHeight);
  root.style.setProperty("--logo-preview-bar-h", LOGO_PREVIEW_BAR_HEIGHT);
  root.style.setProperty("--chrome-h", "calc(var(--header-h) + var(--logo-preview-bar-h))");
}

export function initNavLogoSizeFromStorage() {
  applySizeToDocument(readSize());
}

function subscribe(onStoreChange: () => void) {
  const handler = () => onStoreChange();
  window.addEventListener(CHANGE_EVENT, handler);
  return () => window.removeEventListener(CHANGE_EVENT, handler);
}

function getSnapshot(): NavLogoSize {
  return readSize();
}

export function useNavLogoSize() {
  const size = useSyncExternalStore(subscribe, getSnapshot, () => "sm" as NavLogoSize);

  const setSize = useCallback((next: NavLogoSize) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode */
    }
    applySizeToDocument(next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { size, setSize };
}