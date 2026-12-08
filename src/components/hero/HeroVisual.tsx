"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import styles from "./Hero.module.css";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * 3D phone and browser on wide screens with WebGL. Everything else (phones, no WebGL, data saver)
 * keeps the code-drawn demo that is passed in as `fallback`, so nothing is lost.
 */
export function HeroVisual({ fallback, label }: { fallback: React.ReactNode; label: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 48em)");
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const apply = () => setOn(wide.matches && !saver && hasWebGL());
    apply();
    wide.addEventListener("change", apply);
    return () => wide.removeEventListener("change", apply);
  }, []);

  if (!on) return <>{fallback}</>;
  return (
    <div className={styles.scene} role="img" aria-label={label}>
      <HeroScene />
    </div>
  );
}
