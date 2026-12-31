"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

// A floating island of isometric cubes. Heights roll with ambient waves, rise under the
// cursor, and clicking sends a shockwave across the field.
export default function CubeField({ size = 26, intensity = 1, shift = true }) {
  const wrap = useRef(null);

  useEffect(() => {
    const el = wrap.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -100, 100);
    camera.position.set(10, 10, 10);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0x7d9bd0, 1.0));
    const key = new THREE.DirectionalLight(0xffffff, 2.4);
    key.position.set(4, 10, 2);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x38bdf8, 1.4);
    rim.position.set(-6, 3, 8);
    scene.add(rim);

    const N = size;
    const geo = new THREE.BoxGeometry(0.9, 1, 0.9);
    geo.translate(0, 0.5, 0);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.2 });
    const mesh = new THREE.InstancedMesh(geo, mat, N * N);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.setColorAt(0, new THREE.Color());
    scene.add(mesh);

    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const lo = new THREE.Color("#0f2a5e");
    const mid = new THREE.Color("#2563eb");
    const hi = new THREE.Color("#7dd3fc");
    const mouse = new THREE.Vector2(999, 999);
    const target = new THREE.Vector2(999, 999);
    const waves = [];
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    const ndc = new THREE.Vector2();
    let visible = true;
    let raf;

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      const aspect = w / h;
      const hh = Math.max(11, 14.5 / aspect);
      camera.left = -hh * aspect; camera.right = hh * aspect;
      camera.top = hh; camera.bottom = -hh;
      camera.updateProjectionMatrix();
      const off = shift && aspect > 1.25 ? hh * aspect * 0.34 : 0;
      mesh.position.set(off * 0.7071, -1.2, -off * 0.7071);
    };

    const toGround = (e) => {
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return null;
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (!ray.ray.intersectPlane(plane, hit)) return null;
      return new THREE.Vector2(hit.x - mesh.position.x, hit.z - mesh.position.z);
    };
    const onMove = (e) => { const p = toGround(e); if (p) target.copy(p); else target.set(999, 999); };
    const onDown = (e) => { const p = toGround(e); if (p) waves.push({ x: p.x, z: p.y, t: performance.now() / 1000 }); };

    const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };

    const render = (ms) => {
      const t = reduce ? 0 : ms / 1000;
      mouse.lerp(target, 0.14);
      while (waves.length && t - waves[0].t > 4) waves.shift();
      let i = 0;
      for (let a = 0; a < N; a++) {
        for (let b = 0; b < N; b++, i++) {
          const x = a - (N - 1) / 2, z = b - (N - 1) / 2;
          const r = Math.hypot(x, z);
          const edge = 1 - smooth(N * 0.3, N * 0.5, r);
          let h = 0.7 + 0.55 * Math.sin(x * 0.5 + t * 0.9) * Math.cos(z * 0.45 - t * 0.7) + 0.35 * Math.sin((x + z) * 0.3 - t * 1.2);
          const dm = Math.hypot(x - mouse.x, z - mouse.y);
          h += 3.4 * Math.exp((-dm * dm) / 5);
          for (const w of waves) {
            const age = t - w.t;
            const d = Math.hypot(x - w.x, z - w.z);
            h += Math.exp(-Math.pow(d - age * 8, 2) / 2.2) * Math.exp(-age * 0.8) * 4;
          }
          h = Math.max(0.1, h * intensity) * edge;
          dummy.position.set(x, 0, z);
          if (edge < 0.03) dummy.scale.set(0, 0, 0);
          else dummy.scale.set(1, h, 1);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
          const k = Math.min(h / 4.2, 1);
          col.copy(lo).lerp(mid, Math.min(k * 2, 1)).lerp(hi, Math.max(k * 2 - 1, 0));
          mesh.setColorAt(i, col);
        }
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const loop = (ms) => {
      if (visible) render(ms);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); if (reduce) render(0); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    if (reduce) render(0); else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      geo.dispose(); mat.dispose(); mesh.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, [size, intensity, shift]);

  return <div ref={wrap} className="cube-field" aria-hidden="true" />;
}
