"use client";

import { useSyncExternalStore } from "react";

/**
 * The query that tells a mouse or trackpad (a primary pointer that hovers
 * and is precise) from a touch screen. The search field's autofocus uses it
 * too (`FilterControls`).
 */
export const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(HOVER_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * Whether the primary pointer can hover. Tooltips need it: on a touch
 * screen a tap opens what the tooltip describes (a chip's sidebar), and the
 * tooltip only shows later, when focus returns to the chip. The static
 * export renders as if it can (the server snapshot), and the client
 * corrects it after hydration.
 */
export function useCanHover(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(HOVER_QUERY).matches,
    () => true,
  );
}
