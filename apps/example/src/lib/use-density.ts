import { useSyncExternalStore } from "react";

export type Density = "compact" | "default" | "large";

export const densityOptions: { value: Density; label: string; description: string }[] = [
  { value: "compact", label: "Compact", description: "Fit more on one screen." },
  { value: "default", label: "Default", description: "The kit's standard spacing." },
  { value: "large", label: "Large", description: "More room and bigger text." },
];

const STORAGE_KEY = "bb-ui-example-density";
const listeners = new Set<() => void>();

function readSaved(): Density {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "compact" || saved === "large" ? saved : "default";
}

function current(): Density {
  const value = document.documentElement.dataset.density;
  return value === "compact" || value === "large" ? value : "default";
}

/** Puts the saved density on <html> before the first render, so the page does not jump. */
export function applySavedDensity() {
  document.documentElement.dataset.density = readSaved();
}

/** Sets `data-density` on <html> and saves it, so every picker on the page agrees. */
export function setDensity(value: Density) {
  localStorage.setItem(STORAGE_KEY, value);
  document.documentElement.dataset.density = value;
  for (const listener of listeners) listener();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

/** The density on <html>, with a setter. */
export function useDensity(): [Density, (value: Density) => void] {
  const density = useSyncExternalStore(subscribe, current, () => "default" as const);
  return [density, setDensity];
}
