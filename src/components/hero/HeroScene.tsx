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

/** Tidemark is a self-initiated demo. Both devices show the same planning board. */
function drawPage(c: Ctx, w: number, h: number, progress: number, wide: boolean) {
  c.fillStyle = CREAM;
  c.fillRect(0, 0, w, h);
  c.save();
  c.translate(0, -Math.round(progress * (wide ? 135 : 170)));
  const pad = wide ? 42 : 24;
  function text(value: string, x: number, y: number, size: number, color = INK, bold = false) {
    c.fillStyle = color;
    c.font = `${bold ? 650 : 450} ${size}px Arial, sans-serif`;
    c.fillText(value, x, y);
  }
  text("Tidemark", pad, 58, 29, INK, true);
  text("Sample", w - pad - 69, 55, 18, "#525a52");
  text("Plan the week", pad, 160, wide ? 65 : 47, INK, true);
  text("in one calm view.", pad, wide ? 232 : 217, wide ? 65 : 43, INK, true);
  pill(c, pad, 259, 164, 49, LIME);
  text("Start planning", pad + 18, 290, 20, INK, true);
  const boardX = wide ? 576 : pad;
  const boardY = wide ? 102 : 347;
  const boardW = w - pad - boardX;
  pill(c, boardX, boardY, boardW, 250, "#25332e", 16);
  text("THIS WEEK", boardX + 20, boardY + 37, 17, LIME, true);
  ["Draft launch brief", "Review pricing page", "Send launch invites"].forEach((task, i) => {
    const y = boardY + 61 + i * 58;
    pill(c, boardX + 16, y, boardW - 32, 47, "#384a42", 8);
    text(i === 0 ? "✓" : "○", boardX + 28, y + 30, 20, LIME);
    text(task, boardX + 59, y + 30, 19, CREAM);
  });
  const sectionY = wide ? 416 : 662;
  text("Your weekly rhythm", pad, sectionY, 32, INK, true);
  ["Add your work", "Arrange the week", "Review on Friday"].forEach((label, i) => {
    const y = sectionY + 22 + i * 62;
    pill(c, pad, y, w - pad * 2, 54, "#e4e8dd", 8);
    text(label, pad + 18, y + 35, 22);
  });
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
export default function HeroScene({ onUnavailable }: { onUnavailable: () => void }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      onUnavailable();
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

    const rim = new THREE.DirectionalLight(0xc7deff, 2);
    rim.position.set(-4, 3, -2);
    scene.add(rim);
    const hinge = new THREE.Mesh(track(new RoundedBoxGeometry(4.85, 0.105, 1.72, 4, 0.05)), bodyMat);
    hinge.position.set(0, -1.59, 0.76);
    browser.add(hinge);
    const keys = new THREE.Group();
    const keyGeo = track(new RoundedBoxGeometry(0.24, 0.023, 0.17, 1, 0.012));
    const keyMaterial = track(new THREE.MeshStandardMaterial({ color: "#424844" }));
    const keyboard = new THREE.InstancedMesh(keyGeo, keyMaterial, 48);
    for (let i = 0; i < 48; i++) {
      keyboard.setMatrixAt(i, new THREE.Matrix4().makeTranslation((i % 12 - 5.5) * 0.31, -1.52, 0.27 + Math.floor(i / 12) * 0.22));
    }
    keys.add(keyboard);
    browser.add(keys);
    track(keyboard);
    let raf = 0;
    let visible = true;
    function invalidate() {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(drawFrame);
    }
    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole composition in frame on narrow boxes
      camera.position.z = camera.aspect < 1.15 ? 12.5 * (1.15 / camera.aspect) ** 0.9 : 12.5;
      camera.updateProjectionMatrix();
      invalidate();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      invalidate();
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const resetPointer = () => { target.x = 0; target.y = 0; invalidate(); };
    if (!reduce) el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", resetPointer);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; invalidate(); });
    io.observe(el);

    let previousScreen = -1;
    function drawFrame() {
      raf = 0;
      if (!visible || document.hidden) return;
      const rect = el!.getBoundingClientRect();
      const progress = reduce ? 0 : THREE.MathUtils.clamp((window.innerHeight * 0.12 - rect.top) / rect.height, 0, 1);
      cur.x += (target.x - cur.x) * 0.09;
      cur.y += (target.y - cur.y) * 0.09;
      rig.rotation.set(0.12 + cur.y * 0.1, cur.x * 0.17 - progress * 0.19, -0.02);
      browser.rotation.x = 0.08 + progress * 0.08;
      phone.position.set(1.55 + progress * 0.26, -0.31 + progress * 0.44, 0.9);
      const screen = Math.round(progress * 60);
      if (screen !== previousScreen) {
        deskScreen.draw(screen / 60);
        phoneScreen.draw(screen / 60);
        previousScreen = screen;
      }
      renderer.render(scene, camera);
      if (Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.004) invalidate();
    }
    window.addEventListener("scroll", invalidate, { passive: true });
    document.addEventListener("visibilitychange", invalidate);
    invalidate();
    renderer.domElement.addEventListener("webglcontextlost", onUnavailable);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", invalidate);
      document.removeEventListener("visibilitychange", invalidate);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", resetPointer);
      ro.disconnect();
      io.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.domElement.removeEventListener("webglcontextlost", onUnavailable);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onUnavailable]);

  return <div ref={host} style={{ position: "absolute", inset: 0 }} />;
}
