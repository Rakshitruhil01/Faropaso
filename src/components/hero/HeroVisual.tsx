"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

const HeroBeaconCanvas = dynamic(() => import("./HeroBeaconCanvas"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Loads the persistent WebGL hero scene ("The Beacon Step") client-side when WebGL is available
 * and data-saver is off. The scene rests on the slot below. Everything else keeps the code-drawn
 * demo passed in as `fallback`.
 */
export function HeroVisual({ fallback, label }: { fallback: React.ReactNode; label: string }) {
  const [on, setOn] = useState(false);
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setOn(!saver && hasWebGL());
  }, []);

  if (!on) return <>{fallback}</>;
  return (
    <>
      <div ref={setSlot} className={styles.beaconSlot} role="img" aria-label={label} />
      {slot && <HeroBeaconCanvas anchor={slot} />}
    </>
  );
}
