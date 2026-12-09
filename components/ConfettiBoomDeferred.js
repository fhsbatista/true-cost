"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const ConfettiBoom = dynamic(() => import("./ConfettiBoom"), { ssr: false });

function getPrefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribePrefersReducedMotion(onStoreChange) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

export default function ConfettiBoomDeferred() {
  const prefersReducedMotion = useSyncExternalStore(
    subscribePrefersReducedMotion,
    getPrefersReducedMotion,
    () => true
  );

  if (prefersReducedMotion) {
    return null;
  }

  return <ConfettiBoom />;
}
