"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const LIME = "#ccff65";
const INK = "#161816";
const CREAM = "#f5f3ee";

type Ctx = CanvasRenderingContext2D;

function pill(c: Ctx, x: number, y: number, w: number, h: number, fill: string, r = h / 2) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

/** A tiny landing page, drawn in code. `s` is a scale so one drawing serves phone and desktop. */
function drawPage(c: Ctx, w: number, h: number, scroll: number, wide: boolean) {
  const s = w / (wide ? 960 : 390);
  c.save();
  c.scale(s, s);
  const W = w / s;
  const H = h / s;
  c.fillStyle = CREAM;
  c.fillRect(0, 0, W, H);
  const pad = wide ? 56 : 24;
  const loop = wide ? 900 : 1100;
  const y0 = -((scroll * 60) % loop);
  for (let k = 0; k < 2; k++) {
    c.save();
    c.translate(0, y0 + k * loop);
    // nav
    pill(c, pad, 22, 70, 14, INK, 4);
    if (wide) { pill(c, W - pad - 250, 24, 40, 10, "#9a9a92"); pill(c, W - pad - 190, 24, 40, 10, "#9a9a92"); pill(c, W - pad - 130, 16, 130, 26, LIME); }
    else pill(c, W - pad - 20, 22, 20, 14, INK, 4);
    // hero
    const hw = wide ? 430 : W - 2 * pad;
    pill(c, pad, wide ? 100 : 80, hw, wide ? 30 : 26, INK, 8);
    pill(c, pad, wide ? 142 : 116, hw * 0.78, wide ? 30 : 26, INK, 8);
    pill(c, pad, wide ? 196 : 160, hw * 0.9, 9, "#b5b5ad");
    pill(c, pad, wide ? 214 : 176, hw * 0.65, 9, "#b5b5ad");
    pill(c, pad, wide ? 250 : 208, 150, 38, LIME);
    pill(c, pad + 160, wide ? 250 : 208, 110, 38, "#e4e2da");
    if (wide) {
      // hero picture
      c.fillStyle = INK; c.beginPath(); c.roundRect(W - pad - 330, 90, 330, 220, 18); c.fill();
      pill(c, W - pad - 312, 108, 120, 12, LIME);
      pill(c, W - pad - 312, 134, 250, 8, "#5a5c58");
      pill(c, W - pad - 312, 150, 200, 8, "#5a5c58");
      for (let i = 0; i < 3; i++) { c.fillStyle = "#2b2e2a"; c.beginPath(); c.roundRect(W - pad - 312 + i * 100, 190, 90, 96, 10); c.fill(); }
    } else {
      c.fillStyle = INK; c.beginPath(); c.roundRect(pad, 270, W - 2 * pad, 190, 16); c.fill();
      pill(c, pad + 16, 288, 90, 10, LIME);
      pill(c, pad + 16, 310, W - 2 * pad - 60, 8, "#5a5c58");
      for (let i = 0; i < 2; i++) { c.fillStyle = "#2b2e2a"; c.beginPath(); c.roundRect(pad + 16 + i * ((W - 2 * pad - 48) / 2 + 16), 350, (W - 2 * pad - 48) / 2, 90, 10); c.fill(); }
    }
    // feature cards
    const cy = wide ? 350 : 500;
    const n = wide ? 3 : 2;
    const cw = (W - 2 * pad - (n - 1) * 16) / n;
    for (let i = 0; i < n; i++) {
      c.fillStyle = "#fff"; c.strokeStyle = "#dedcd3"; c.lineWidth = 1.5;
      c.beginPath(); c.roundRect(pad + i * (cw + 16), cy, cw, wide ? 150 : 130, 14); c.fill(); c.stroke();
      c.fillStyle = LIME; c.beginPath(); c.arc(pad + i * (cw + 16) + 26, cy + 30, 12, 0, Math.PI * 2); c.fill();
      pill(c, pad + i * (cw + 16) + 16, cy + 58, cw * 0.6, 9, INK, 4);
      pill(c, pad + i * (cw + 16) + 16, cy + 76, cw * 0.8, 7, "#b5b5ad");
      pill(c, pad + i * (cw + 16) + 16, cy + 90, cw * 0.5, 7, "#b5b5ad");
    }
    // signup band
    const by = wide ? 540 : 660;
    c.fillStyle = INK; c.beginPath(); c.roundRect(pad, by, W - 2 * pad, wide ? 110 : 120, 18); c.fill();
    pill(c, pad + 24, by + 28, wide ? 220 : 150, 14, "#f5f3ee", 5);
    pill(c, pad + 24, by + 54, wide ? 160 : 110, 8, "#8d8f8a");
    pill(c, W - pad - (wide ? 150 : 110) - 16, by + (wide ? 36 : 70), wide ? 150 : 110, 38, LIME);
    c.restore();
  }
  c.restore();
}

function makeScreen(w: number, h: number, wide: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const draw = (t: number) => { drawPage(ctx, w, h, t, wide); tex.needsUpdate = true; };
  return { tex, draw };
}

/**
 * A phone and a browser window showing a small landing page, floating with lime light.
 * It follows the pointer and the page scroll. Decorative: the parent carries the label.
 */
export default function HeroScene({ onReady }: { onReady?: () => void }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0, 12.5);

    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 6);
    scene.add(key);
    const glow = new THREE.PointLight(0xccff65, 14, 14);
    glow.position.set(-2.5, -1.5, 3);
    scene.add(glow);

    const disposables: { dispose(): void }[] = [];
    const track = <T extends { dispose(): void }>(o: T) => (disposables.push(o), o);

    const rig = new THREE.Group();
    scene.add(rig);

    // Browser window (back, left)
    const phoneScreen = makeScreen(390, 800, false);
    const deskScreen = makeScreen(960, 600, true);
    track(phoneScreen.tex); track(deskScreen.tex);

    const browser = new THREE.Group();
    const bodyMat = track(new THREE.MeshStandardMaterial({ color: INK, roughness: 0.45, metalness: 0.4 }));
    const frame = new THREE.Mesh(track(new RoundedBoxGeometry(4.6, 3.1, 0.14, 4, 0.12)), bodyMat);
    browser.add(frame);
    const dScreen = new THREE.Mesh(
      track(new THREE.PlaneGeometry(4.4, 2.75)),
      track(new THREE.MeshBasicMaterial({ map: deskScreen.tex })),
    );
    dScreen.position.set(0, -0.14, 0.075);
    browser.add(dScreen);
    // window dots
    [LIME, "#6b6e69", "#6b6e69"].forEach((col, i) => {
      const dot = new THREE.Mesh(track(new THREE.CircleGeometry(0.045, 20)), track(new THREE.MeshBasicMaterial({ color: col })));
      dot.position.set(-2.05 + i * 0.14, 1.4, 0.076);
      browser.add(dot);
    });
    browser.position.set(-0.9, 0.25, -0.6);
    browser.rotation.set(0.02, 0.32, 0);
    rig.add(browser);

    // Phone (front, right)
    const phone = new THREE.Group();
    const pBody = new THREE.Mesh(track(new RoundedBoxGeometry(1.5, 3.05, 0.2, 5, 0.22)), bodyMat);
    phone.add(pBody);
    const pScreen = new THREE.Mesh(
      track(new THREE.PlaneGeometry(1.34, 2.88)),
      track(new THREE.MeshBasicMaterial({ map: phoneScreen.tex })),
    );
    pScreen.position.z = 0.102;
    phone.add(pScreen);
    const notch = new THREE.Mesh(track(new RoundedBoxGeometry(0.42, 0.09, 0.02, 2, 0.04)), bodyMat);
    notch.position.set(0, 1.33, 0.11);
    phone.add(notch);
    phone.position.set(1.7, -0.35, 0.9);
    phone.rotation.set(0, -0.28, 0.04);
    rig.add(phone);

    // Floating lime pieces
    const bits: THREE.Mesh[] = [];
    const limeMat = track(new THREE.MeshStandardMaterial({ color: LIME, roughness: 0.3, metalness: 0.1, emissive: LIME, emissiveIntensity: 0.25 }));
    const bitGeo = [track(new THREE.IcosahedronGeometry(0.16, 0)), track(new RoundedBoxGeometry(0.28, 0.28, 0.28, 3, 0.07)), track(new THREE.TorusGeometry(0.15, 0.05, 12, 24))];
    const spots: [number, number, number][] = [[-2.9, 1.7, 0.6], [2.9, 1.9, -0.2], [0.2, -2.0, 1.4], [-2.6, -1.6, 0.9], [3.2, -0.2, 0.4]];
    spots.forEach((p, i) => {
      const m = new THREE.Mesh(bitGeo[i % 3], limeMat);
      m.position.set(...p);
      rig.add(m);
      bits.push(m);
    });

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole composition in frame on narrow boxes
      camera.position.z = camera.aspect < 1.15 ? 12.5 * (1.15 / camera.aspect) ** 0.9 : 12.5;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    if (!reduce) window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const frame_ = () => {
      raf = requestAnimationFrame(frame_);
      if (!visible) return;
      const t = clock.getElapsedTime();
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      const sy = Math.min(window.scrollY / 700, 1);
      rig.rotation.y = cur.x * 0.35 - sy * 0.35;
      rig.rotation.x = cur.y * 0.18 + sy * 0.1;
      rig.position.y = Math.sin(t * 0.9) * 0.08;
      phone.position.y = -0.35 + Math.sin(t * 1.2 + 1) * 0.1;
      browser.position.y = 0.25 + Math.sin(t * 0.8) * 0.07;
      bits.forEach((b, i) => {
        b.rotation.x = t * (0.5 + i * 0.12);
        b.rotation.y = t * (0.7 - i * 0.08);
        b.position.y += Math.sin(t + i) * 0.0015;
      });
      phoneScreen.draw(t);
      deskScreen.draw(t * 0.7);
      renderer.render(scene, camera);
    };

    if (reduce) {
      phoneScreen.draw(0.4);
      deskScreen.draw(0.4);
      renderer.render(scene, camera);
    } else {
      frame_();
    }
    onReady?.();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  return <div ref={host} style={{ position: "absolute", inset: 0 }} />;
}
