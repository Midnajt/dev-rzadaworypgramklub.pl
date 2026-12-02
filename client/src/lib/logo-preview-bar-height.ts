const PREVIEW_BAR = ".logo-size-preview";

export function syncLogoPreviewBarHeight() {
  const bar = document.querySelector<HTMLElement>(PREVIEW_BAR);
  const root = document.documentElement;
  const height = bar?.getBoundingClientRect().height;
  if (height && height > 0) {
    root.style.setProperty("--logo-preview-bar-h", `${height}px`);
  }
  root.style.setProperty("--chrome-h", "calc(var(--header-h) + var(--logo-preview-bar-h))");
}

export function observeLogoPreviewBarHeight(bar: HTMLElement) {
  const sync = () => syncLogoPreviewBarHeight();
  sync();
  const observer = new ResizeObserver(sync);
  observer.observe(bar);
  window.addEventListener("resize", sync);
  return () => {
    observer.disconnect();
    window.removeEventListener("resize", sync);
  };
}