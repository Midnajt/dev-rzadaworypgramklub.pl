import { useSyncExternalStore } from "react";

const KEY = "header-logo-scale";

/** Current size, then three steps of +5%. */
export const LOGO_SCALE_STEPS = [1, 1.05, 1.1, 1.15] as const;

export type LogoScaleStep = 0 | 1 | 2 | 3;

function isStep(value: number): value is LogoScaleStep {
  return value === 0 || value === 1 || value === 2 || value === 3;
}

function read(): LogoScaleStep {
  try {
    const raw = Number(localStorage.getItem(KEY));
    if (isStep(raw)) return raw;
  } catch {
    /* private mode */
  }
  return 0;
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

function apply(step: LogoScaleStep) {
  const root = document.documentElement;
  if (step === 0) root.style.removeProperty("--nav-logo-scale");
  else root.style.setProperty("--nav-logo-scale", String(LOGO_SCALE_STEPS[step]));
}

apply(current);

export function useHeaderLogoScale(): LogoScaleStep {
  return useSyncExternalStore(subscribe, () => current, () => 0);
}

export function setHeaderLogoScale(step: LogoScaleStep) {
  current = step;
  try {
    if (step === 0) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, String(step));
  } catch {
    /* private mode */
  }
  apply(step);
  emit();
}
