// The active desk filter, shared by the Desk and Drawer islands. Astro islands on one page import
// the same module instance, so a module-level store is enough (no extra state library).
import { useSyncExternalStore } from "react";
import type { Filter } from "./desk";

let current: Filter = "featured";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setFilter(next: Filter) {
  if (next === current) return;
  current = next;
  for (const l of listeners) l();
}

/** The active filter. Server render (and first client render) use "featured". */
export function useFilter(): Filter {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => "featured",
  );
}
