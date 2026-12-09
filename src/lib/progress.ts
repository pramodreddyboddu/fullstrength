"use client";

import { useMemo, useSyncExternalStore } from "react";

// Which labs this visitor has finished. Kept in the browser only
// (localStorage) — no account, nothing sent anywhere.
const KEY = "fullstrength:labs-done";
const listeners = new Set<() => void>();

function read() {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function useDoneLabs() {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => new Set(raw.split(",").filter(Boolean)), [raw]);
}

export function setLabDone(id: string, done: boolean) {
  const next = new Set(read().split(",").filter(Boolean));
  if (done) next.add(id);
  else next.delete(id);
  try {
    window.localStorage.setItem(KEY, [...next].join(","));
  } catch {
    // Private mode or storage disabled: progress just won't persist.
  }
  listeners.forEach((listener) => listener());
}
