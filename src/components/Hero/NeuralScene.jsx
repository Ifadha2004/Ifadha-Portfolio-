import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const BX = 9.5, BY = 5.2, BZ = 4;
const LINK = 2.4;
const PURPLE = new THREE.Color("#a993fe");
const CYAN = new THREE.Color("#67e8f9");

function makeSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.3, "rgba(255,255,255,0.8)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/** Drifting particle network: nodes connect when close, and flee the cursor. */
function Network({ count, still, pointer }) {
  const group = useRef();
  const maxLines = count * 7;

  const { pos, vel, linePos, lineCol } = useMemo(() => {
    const p = new Float32Array(count * 3);
    const v = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() * 2 - 1) * BX;
      p[i * 3 + 1] = (Math.random() * 2 - 1) * BY;
      p[i * 3 + 2] = (Math.random() * 2 - 1) * BZ;
      v[i * 3] = (Math.random() - 0.5) * 0.01;
      v[i * 3 + 1] = (Math.random() - 0.5) * 0.01;
      v[i * 3 + 2] = (Math.random() - 0.5) * 0.006;
    }
    return { pos: p, vel: v, linePos: new Float32Array(maxLines * 6), lineCol: new Float32Array(maxLines * 6) };
  }, [count, maxLines]);

  const sprite = useMemo(makeSprite, []);
  const pGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    return g;
  }, [pos]);
  const lGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(linePos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute("color", new THREE.BufferAttribute(lineCol, 3).setUsage(THREE.DynamicDrawUsage));
    g.setDrawRange(0, 0);
    return g;
  }, [linePos, lineCol]);

  const rebuildLines = () => {
    let n = 0;
    for (let i = 0; i < count && n < maxLines; i++) {
      const ix = i * 3;
      for (let j = i + 1; j < count && n < maxLines; j++) {
        const jx = j * 3;
        const dx = pos[ix] - pos[jx], dy = pos[ix + 1] - pos[jx + 1], dz = pos[ix + 2] - pos[jx + 2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < LINK * LINK) {
          const a = 1 - Math.sqrt(d2) / LINK;
          const mix = (pos[ix] + BX) / (BX * 2);
          const r = PURPLE.r + (CYAN.r - PURPLE.r) * mix;
          const g = PURPLE.g + (CYAN.g - PURPLE.g) * mix;
          const b = PURPLE.b + (CYAN.b - PURPLE.b) * mix;
          const o = n * 6;
          linePos[o] = pos[ix]; linePos[o + 1] = pos[ix + 1]; linePos[o + 2] = pos[ix + 2];
          linePos[o + 3] = pos[jx]; linePos[o + 4] = pos[jx + 1]; linePos[o + 5] = pos[jx + 2];
          lineCol[o] = lineCol[o + 3] = r * a;
          lineCol[o + 1] = lineCol[o + 4] = g * a;
          lineCol[o + 2] = lineCol[o + 5] = b * a;
          n++;
        }
      }
    }
    lGeo.setDrawRange(0, n * 2);
    lGeo.attributes.position.needsUpdate = true;
    lGeo.attributes.color.needsUpdate = true;
  };

  useEffect(() => { rebuildLines(); /* first frame, also covers reduced-motion */ });

  useFrame((state, dt) => {
    if (still) return;
    const k = Math.min(dt, 0.05) * 60;
    const mx = pointer.current.x * BX * 0.9;
    const my = pointer.current.y * BY * 0.9;
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const dx = pos[ix] - mx, dy = pos[ix + 1] - my;
      const d2 = dx * dx + dy * dy;
      if (d2 < 5 && d2 > 0.0001) {
        const f = (1 - d2 / 5) * 0.05 * k;
        const inv = 1 / Math.sqrt(d2);
        pos[ix] += dx * inv * f;
        pos[ix + 1] += dy * inv * f;
      }
      pos[ix] += vel[ix] * k;
      pos[ix + 1] += vel[ix + 1] * k;
      pos[ix + 2] += vel[ix + 2] * k;
      if (pos[ix] > BX || pos[ix] < -BX) vel[ix] *= -1;
      if (pos[ix + 1] > BY || pos[ix + 1] < -BY) vel[ix + 1] *= -1;
      if (pos[ix + 2] > BZ || pos[ix + 2] < -BZ) vel[ix + 2] *= -1;
    }
    pGeo.attributes.position.needsUpdate = true;
    rebuildLines();

    const t = state.clock.elapsedTime;
    group.current.rotation.y += (pointer.current.x * 0.18 + Math.sin(t * 0.15) * 0.05 - group.current.rotation.y) * 0.04;
    group.current.rotation.x += (-pointer.current.y * 0.1 - group.current.rotation.x) * 0.04;
  });

  return (
    <group ref={group}>
      <points geometry={pGeo} frustumCulled={false}>
        <pointsMaterial map={sprite} size={0.22} sizeAttenuation transparent opacity={0.95} color="#cfc6ff" depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <lineSegments geometry={lGeo} frustumCulled={false}>
        <lineBasicMaterial vertexColors transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

/** Wireframe "core": two counter-rotating polyhedra + an orbit ring. */
function Core({ mobile, still }) {
  const a = useRef(), b = useRef(), ring = useRef();
  useFrame((_, dt) => {
    if (still) return;
    a.current.rotation.x += dt * 0.12; a.current.rotation.y += dt * 0.18;
    b.current.rotation.x -= dt * 0.22; b.current.rotation.z += dt * 0.16;
    ring.current.rotation.z += dt * 0.1;
  });
  return (
    <group position={mobile ? [1.2, 3.1, -3] : [4.6, 0.3, -1]} scale={mobile ? 1.5 : 2.5}>
      <mesh ref={a}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#a993fe" wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={b} scale={0.52}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.85} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.55, 0.006, 8, 160]} />
        <meshBasicMaterial color="#a993fe" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

export default function NeuralScene() {
  const wrap = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);

  const reduce = useMemo(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const mobile = useMemo(() => window.innerWidth < 800, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(wrap.current);
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("pointermove", move); };
  }, []);

  return (
    <div ref={wrap} className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, mobile ? 1.5 : 2]}
        camera={{ position: [0, 0, 10], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={reduce ? "demand" : visible ? "always" : "never"}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <Network count={mobile ? 70 : 130} still={reduce} pointer={pointer} />
        <Core mobile={mobile} still={reduce} />
      </Canvas>
    </div>
  );
}
