"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";

/**
 * Places saved from destination guides, kept in the browser until the Phase 4
 * trip planner (IndexedDB) takes over and asks which trip and day to add them to.
 */
const KEY = "ia:saved-places";
const SavedPlaceSchema = z.object({
  id: z.string(), // "<destination>" or "<destination>/<attraction>"
  name: z.string(),
  destination: z.string(),
  savedAt: z.string(),
});
export type SavedPlace = z.infer<typeof SavedPlaceSchema>;

const listeners = new Set<() => void>();
let cache: { raw: string | null; value: SavedPlace[] } = { raw: null, value: [] };
const EMPTY: SavedPlace[] = [];

function read(): SavedPlace[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw === cache.raw) return cache.value;
  const parsed = z.array(SavedPlaceSchema).safeParse(raw ? JSON.parse(raw) : []);
  cache = { raw, value: parsed.success ? parsed.data : [] };
  return cache.value;
}

function write(places: SavedPlace[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(places));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

export function toggleSavedPlace(place: Omit<SavedPlace, "savedAt">) {
  const current = read();
  const exists = current.some((p) => p.id === place.id);
  write(exists ? current.filter((p) => p.id !== place.id) : [...current, { ...place, savedAt: new Date().toISOString() }]);
}

export function removeSavedPlace(id: string) {
  write(read().filter((p) => p.id !== id));
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSavedPlaces(): SavedPlace[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
