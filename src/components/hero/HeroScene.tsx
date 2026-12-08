"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import styles from "./Hero.module.css";

const graphite = "#161816";
const lime = "#ccff65";
const width = 480;
const height = 710;

/** Each leaf has a printed process cover and one third of a continuous demo website. */
function printLeaf(index: number, reverse: boolean) {
  const paper = document.createElement("canvas");
  paper.width = width;
  paper.height = height;
  const ctx = paper.getContext("2d")!;
  const fill = (color: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  function type(value: string, x: number, y: number, font: string, ink: string) {
    ctx.fillStyle = ink;
    ctx.font = font;
    ctx.fillText(value, x, y);
  }
  if (!reverse) {
    const ink = index === 0 ? "#f4f5ea" : graphite;
    fill([graphite, lime, "#d8dfd4"][index], 0, 0, width, height);
    type("FAROPASO", 32, 56, "bold 25px Arial", ink);
    type("0" + (index + 1), 393, 56, "22px monospace", ink);
    // A continuous twisted ribbon printed across three independently moving surfaces.
    ctx.save();
    ctx.translate(-index * width, 0);
    ctx.lineWidth = 3;
    for (let i = 0; i < 74; i++) {
      const t = i / 73;
      ctx.beginPath();
      for (let x = -8; x <= width * 3 + 8; x += 8) {
        const a = x / 185;
        const y = 318 + 82 * Math.sin(a) + (t - 0.5) * 270 * Math.cos(a * 0.78)
          + 27 * Math.sin(t * Math.PI + a);
        if (x === -8) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = index === 0 ? lime : graphite;
      ctx.stroke();
    }
    ctx.restore();
    type(["Brief.", "Build.", "Launch."][index], 26, 638, "italic 94px Georgia", ink);
    fill(ink, 32, 668, 416, 2);
  } else {
    ctx.translate(-index * width, 0);
    fill("#f2f2e7", 0, 0, width * 3, height);
    type("Tidemark", 45, 76, "bold 49px Arial", graphite);
    type("SAMPLE WEBSITE", 1110, 68, "23px monospace", "#46514b");
    fill("#b2b9ab", 44, 100, 1350, 2);
    type("Plan the week", 44, 275, "bold 104px Arial", graphite);
    type("in one calm view.", 42, 397, "italic 105px Georgia", graphite);
    fill(lime, 48, 484, 294, 76);
    type("Start planning", 71, 534, "bold 34px Arial", graphite);
    fill("#203a30", 895, 166, 497, 463);
    type("THIS WEEK", 932, 228, "bold 26px monospace", lime);
    ["Draft launch brief", "Review pricing page", "Send launch invites"].forEach((task, i) => {
      const y = 273 + 100 * i;
      fill("#385546", 929, y, 426, 72);
      type(task, 949, y + 47, "30px Arial", "#f5f6ed");
    });
  }
  const texture = new THREE.CanvasTexture(paper);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export default function HeroScene({ onUnavailable }: { onUnavailable: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const meter = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      onUnavailable();
      return;
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    const studio = new RoomEnvironment();
    const generator = new THREE.PMREMGenerator(renderer);
    const reflections = generator.fromScene(studio, 0.04);
    studio.dispose();
    generator.dispose();
    scene.environment = reflections.texture;
    const rig = new THREE.Group();
    scene.add(rig);
    const frame = new RoundedBoxGeometry(1.68, 2.48, 0.095, 3, 0.048);
    const metal = new THREE.MeshStandardMaterial({ color: "#b7c4ae", metalness: 0.88, roughness: 0.24 });
    const surface = new THREE.PlaneGeometry(1.645, 2.44);
    const prints: THREE.CanvasTexture[] = [];
    const inks: THREE.MeshBasicMaterial[] = [];
    const leaves = Array.from({ length: 3 }, (_, i) => {
      const leaf = new THREE.Group();
      leaf.add(new THREE.Mesh(frame, metal));
      for (const reverse of [false, true]) {
        const texture = printLeaf(i, reverse);
        const ink = new THREE.MeshBasicMaterial({ map: texture });
        const face = new THREE.Mesh(surface, ink);
        face.position.z = reverse ? -0.049 : 0.049;
        face.rotation.y = reverse ? Math.PI : 0;
        leaf.add(face);
        prints.push(texture);
        inks.push(ink);
      }
      rig.add(leaf);
      return leaf;
    });
    let visible = true;
    let frameId = 0;
    let last = 0;
    let scroll = 0;
    const aim = new THREE.Vector2();
    const gaze = new THREE.Vector2();
    function schedule() {
      if (visible && !document.hidden && !frameId) frameId = requestAnimationFrame(draw);
    }
    function draw(now: number) {
      frameId = 0;
      if (!visible || document.hidden) return;
      const rect = el!.getBoundingClientRect();
      const goal = THREE.MathUtils.clamp((window.innerHeight * 0.28 - rect.top) / (rect.height * 0.61), 0, 1);
      const alpha = 1 - Math.exp(-Math.min(now - last, 80) / 95);
      last = now;
      scroll += (goal - scroll) * alpha;
      gaze.lerp(aim, alpha);
      rig.rotation.set(-0.1 + gaze.y * 0.11, -0.14 + gaze.x * 0.18 + scroll * 0.14, -0.085 * (1 - scroll));
      leaves.forEach((leaf, i) => {
        const flip = THREE.MathUtils.smoothstep(scroll, i * 0.105, 0.72 + i * 0.105);
        const arc = Math.sin(flip * Math.PI);
        leaf.position.set((i - 1) * (1.70 + 0.17 * arc), (1 - i) * 0.22 * (1 - flip) + 0.21 * arc, 0.48 * arc);
        leaf.rotation.set(0.06 * (i - 1) * (1 - flip), (i - 1) * 0.29 * (1 - flip) + Math.PI * flip, 0);
      });
      if (meter.current) meter.current.style.transform = `scaleX(${scroll})`;
      renderer.render(scene, camera);
      if (Math.abs(goal - scroll) + gaze.distanceTo(aim) > 0.001) schedule();
    }
    function resize() {
      const w = el!.clientWidth || 1;
      const h = el!.clientHeight || 1;
      camera.aspect = w / h;
      camera.position.z = Math.max(6.8, 10.8 / camera.aspect);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      schedule();
    }
    function move(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const rect = el!.getBoundingClientRect();
      aim.set(2 * (event.clientX - rect.left) / rect.width - 1, 2 * (event.clientY - rect.top) / rect.height - 1);
      schedule();
    }
    function leave() { aim.set(0, 0); schedule(); }
    const size = new ResizeObserver(resize);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); });
    size.observe(el);
    visibility.observe(el);
    resize();
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    renderer.domElement.addEventListener("webglcontextlost", onUnavailable);
    return () => {
      size.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("visibilitychange", schedule);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      renderer.domElement.removeEventListener("webglcontextlost", onUnavailable);
      for (const resource of [...prints, ...inks, frame, metal, surface, reflections]) resource.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onUnavailable]);
  return (
    <>
      <div className={styles.folio} ref={host} />
      <div className={styles.caption} aria-hidden="true">
        <span>Process study</span><span>Scroll to unfold</span>
        <i><span ref={meter} /></i>
      </div>
    </>
  );
}
