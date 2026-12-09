import { useSyncExternalStore } from "react";

const KEY = "header-lzs-logo";

function read(): boolean {
  try {
    return localStorage.getItem(KEY) !== "0";
  } catch {
    return true;
  }
}

let current = read();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  for (const listener of listeners) listener();
}

export function useHeaderLzs(): boolean {
  return useSyncExternalStore(subscribe, () => current, () => true);
}

export function setHeaderLzs(show: boolean) {
  current = show;
  try {
    if (show) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, "0");
  } catch {
    /* private mode */
  }
  emit();
}
