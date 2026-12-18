import type { CSSProperties } from "react";

/** Stagger helper for scroll reveals: sets the --d transition delay. */
export function delay(seconds: number): CSSProperties {
  return { "--d": `${seconds}s` } as CSSProperties;
}
