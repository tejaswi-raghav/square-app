"use client";
import { useSyncExternalStore } from "react";
import { editions, type EditionCode } from "@/design/tokens";

/**
 * The selected edition, shared by every edition-aware view on the site (3D showcase, packaging,
 * exploded view), remembered in this browser only.
 */
const KEY = "vi-edition";
let current: EditionCode = "OS";
const listeners = new Set<() => void>();
let loaded = false;

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const v = localStorage.getItem(KEY) as EditionCode | null;
    if (v && editions.some((e) => e.code === v)) current = v;
  } catch {}
}

export function setEdition(code: EditionCode) {
  current = code;
  try {
    localStorage.setItem(KEY, code);
  } catch {}
  listeners.forEach((l) => l());
}

export function useEdition() {
  const code = useSyncExternalStore(
    (cb) => {
      load();
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => {
      load();
      return current;
    },
    () => "OS" as EditionCode,
  );
  return editions.find((e) => e.code === code)!;
}
