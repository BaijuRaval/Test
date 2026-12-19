// Three.js layer: hero 3D object (rings | heart | balloons | gem) + floating particles (petals | sparkles | diyas | confetti | snow).
// Pixel ratio is capped, the loop pauses when hidden, and quality drops automatically if the frame rate is low.
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { coarse, reduced } from "../lib/utils";

const col = (v, fb) => new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(v).trim() || fb);
const dot = () => { const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d"); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "#fff"); r.addColorStop(0.3, "rgba(255,255,255,.7)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); };
const heartShape = () => { const s = new THREE.Shape(); s.moveTo(0, -1); s.bezierCurveTo(-1.6, -0.1, -1.1, 1.1, 0, 0.55); s.bezierCurveTo(1.1, 1.1, 1.6, -0.1, 0, -1); return s; };

function makeHero(kind, gold, accent2) {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: gold, metalness: 1, roughness: 0.2, envMapIntensity: 1.3 });
  if (kind === "rings") {
    const a = new THREE.Mesh(new THREE.TorusGeometry(1, 0.13, 32, 100), metal); const b = a.clone(); b.scale.setScalar(0.92); b.position.x = 1.05; b.rotation.y = Math.PI / 2.3;
    a.position.x = -0.55; b.position.x = 0.55; g.add(a, b);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.17), new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0, roughness: 0, transmission: 0.9, thickness: 0.6, ior: 2.3 })); gem.position.set(-0.55, 1.05, 0); g.add(gem);
  } else if (kind === "heart") {
    const m = new THREE.Mesh(new THREE.ExtrudeGeometry(heartShape(), { depth: 0.5, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.12, bevelSegments: 8, curveSegments: 32 }), new THREE.MeshStandardMaterial({ color: accent2, metalness: 0.6, roughness: 0.25, envMapIntensity: 1.2 }));
    m.geometry.center(); m.scale.setScalar(1.3); g.add(m);
  } else if (kind === "gem") {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(1.25, 0), new THREE.MeshPhysicalMaterial({ color: gold, metalness: 0.9, roughness: 0.12, clearcoat: 1, envMapIntensity: 1.5, flatShading: true })); m.scale.y = 1.35; g.add(m);
    const w = new THREE.Mesh(new THREE.OctahedronGeometry(1.5, 0), new THREE.MeshBasicMaterial({ color: gold, wireframe: true, transparent: true, opacity: 0.35 })); w.scale.y = 1.35; g.add(w);
  } else if (kind === "balloons") {
    const cols = [accent2, gold, "#2ec4b6", "#ff9f1c", "#8e7dff"];
    cols.forEach((c, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 32), new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.15, envMapIntensity: 1.2 })); b.scale.y = 1.18;
      const x = (i - 2) * 0.95 + (i % 2) * 0.15, y = 0.45 + (i % 3) * 0.35; b.position.set(x, y, (i % 2) * 0.4); b.userData = { ph: i * 1.3, y0: y };
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, y - 0.75, b.position.z), new THREE.Vector3(0, -2.6, 0)]), new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55 })); g.add(b, line); });
  }
  return g;
}

export default function Stage3D({ hero3d = "rings", particles = "petals" }) {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current; let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !coarse(), powerPreference: "high-performance" }); } catch { return; }
    const isCoarse = coarse(); let pr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 2); renderer.setPixelRatio(pr);
    const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100); camera.position.set(0, 0, 8);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.add(new THREE.AmbientLight("#ffffff", 0.35)); const key = new THREE.DirectionalLight("#fff2d0", 2.2); key.position.set(3, 4, 5); scene.add(key);
    const gold = col("--accent", "#d4a537"), a2 = col("--accent2", "#9b1b30"), paper = col("--paper", "#fff6e5");
    const hero = hero3d && hero3d !== "none" ? makeHero(hero3d, gold, a2) : null; if (hero) scene.add(hero);

    // particles
    const N = reduced() ? 0 : particles === "none" ? 0 : isCoarse ? 55 : 110; let pMesh, pdata = [], dummy = new THREE.Object3D();
    const palette = particles === "petals" ? ["#ffb3c1", "#ff8fa3", "#ffd6dd", "#f4a261", "#fff"] : particles === "confetti" ? [a2, gold, "#2ec4b6", "#ff9f1c", "#8e7dff", "#ff6b6b"] : [gold, paper];
    if (N && (particles === "petals" || particles === "confetti")) {
      const geo = particles === "petals" ? new THREE.CircleGeometry(0.12, 10) : new THREE.PlaneGeometry(0.14, 0.22); if (particles === "petals") geo.scale(1, 1.6, 1);
      pMesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0.9 }), N);
      for (let i = 0; i < N; i++) { pMesh.setColorAt(i, new THREE.Color(palette[i % palette.length])); pdata.push({ x: (Math.random() - 0.5) * 16, y: (Math.random() - 0.5) * 14, z: (Math.random() - 0.5) * 6 - 1, s: 0.5 + Math.random() * 0.9, v: 0.25 + Math.random() * 0.5, ph: Math.random() * 6.28, rx: Math.random() * 3, ry: Math.random() * 3, w: 0.4 + Math.random() * 1.2 }); }
      scene.add(pMesh);
    } else if (N) {
      const pos = new Float32Array(N * 3); for (let i = 0; i < N; i++) { pdata.push({ x: (Math.random() - 0.5) * 16, y: (Math.random() - 0.5) * 14, z: (Math.random() - 0.5) * 6 - 1, v: 0.12 + Math.random() * 0.35, ph: Math.random() * 6.28 }); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const warm = particles === "diyas"; pMesh = new THREE.Points(g, new THREE.PointsMaterial({ map: dot(), size: particles === "snow" ? 0.16 : 0.2, color: particles === "snow" ? "#ffffff" : warm ? "#ffb347" : gold, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.95 })); scene.add(pMesh);
    }
    let w = 1, h = 1; const resize = () => { w = innerWidth; h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.position.z = w < 600 ? 10.5 : 8; camera.updateProjectionMatrix(); };
    resize(); addEventListener("resize", resize);
    const mouse = { x: 0, y: 0 }; const mv = (e) => { mouse.x = (e.clientX / innerWidth - 0.5) * 2; mouse.y = (e.clientY / innerHeight - 0.5) * 2; }; addEventListener("pointermove", mv, { passive: true });
    let raf, last = performance.now(), frames = 0, acc = 0, lowQ = false, hidden = false; const vis = () => (hidden = document.hidden); document.addEventListener("visibilitychange", vis);
    const loop = (now) => {
      raf = requestAnimationFrame(loop); if (hidden) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now; const time = now / 1000; const sy = scrollY, vh = innerHeight, prog = Math.min(1, sy / (vh * 1.0));
      if (frames++ < 90) { acc += dt; } else if (frames === 91 && !lowQ && acc / 90 > 0.034) { lowQ = true; renderer.setPixelRatio(1); renderer.setSize(w, h, false); if (pMesh?.isInstancedMesh) pMesh.count = Math.floor(N / 2); }
      if (hero) {
        const s = (w < 600 ? 0.6 : 0.8) * (1 - prog * 0.85); hero.visible = prog < 0.98; hero.scale.setScalar(Math.max(0.001, s));
        hero.rotation.y = time * 0.5 + sy * 0.004 + mouse.x * 0.4; hero.rotation.x = Math.sin(time * 0.6) * 0.15 + mouse.y * 0.25 + prog * 1.2; hero.position.x = w < 600 ? 0 : 3.7; hero.position.y = (w < 600 ? 2.8 : 0.9) + Math.sin(time) * 0.12 + prog * 2.5;
        if (hero3d === "rings") { hero.children[0].position.x = -0.55 - Math.sin(prog * 3) * 0.4; hero.children[1].position.x = 0.55 + Math.sin(prog * 3) * 0.4; }
        if (hero3d === "balloons") hero.children.forEach((c) => { if (c.userData.ph !== undefined) c.position.y = c.userData.y0 + Math.sin(time * 1.1 + c.userData.ph) * 0.12; });
      }
      if (pMesh?.isInstancedMesh) {
        for (let i = 0; i < pMesh.count; i++) { const p = pdata[i]; const y = ((p.y - time * p.v - sy * 0.004) % 14 + 14) % 14 - 7; dummy.position.set(p.x + Math.sin(time * p.w + p.ph) * 0.5, y, p.z); dummy.rotation.set(p.rx + time * p.w, p.ry + time * 0.7, time * 0.4); dummy.scale.setScalar(p.s); dummy.updateMatrix(); pMesh.setMatrixAt(i, dummy.matrix); }
        pMesh.instanceMatrix.needsUpdate = true;
      } else if (pMesh) {
        const a = pMesh.geometry.attributes.position; const dir = particles === "snow" ? -1 : 1;
        for (let i = 0; i < N; i++) { const p = pdata[i]; a.setXYZ(i, p.x + Math.sin(time * 0.6 + p.ph) * 0.4, ((p.y + dir * time * p.v + sy * 0.003 * dir) % 14 + 14) % 14 - 7, p.z); } a.needsUpdate = true;
        pMesh.material.opacity = 0.7 + Math.sin(time * 2) * 0.25;
      }
      camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.04; camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", mv); document.removeEventListener("visibilitychange", vis); scene.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); }); pm.dispose(); renderer.dispose(); };
  }, [hero3d, particles]);
  return <canvas ref={ref} className="fixed inset-0 z-[20] h-full w-full pointer-events-none" aria-hidden="true" />;
}
