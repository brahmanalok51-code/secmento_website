import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function WaveMatrixField({ scrollState }) {
  const groupRef = useRef();
  const pointsRef = useRef();
  const wireRef = useRef();

  const segX = 72;
  const segY = 30;
  const width = 15;
  const depth = 8;

  const { geometry, basePositions, count } = useMemo(() => {
    const geom = new THREE.PlaneGeometry(width, depth, segX, segY);
    geom.rotateX(-Math.PI / 2.35);
    const pos = geom.attributes.position;
    const base = new Float32Array(pos.array.length);
    base.set(pos.array);
    return { geometry: geom, basePositions: base, count: pos.count };
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const s = scrollState.current;
    const pos = geometry.attributes.position;
    const arr = pos.array;

    const amp = 0.55 + s.progress * 0.65;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const bx = basePositions[i3];
      const bz = basePositions[i3 + 2];

      const wave =
        Math.sin(bx * 0.55 + t * 1.15) * 0.45 +
        Math.cos(bz * 0.85 - t * 0.9) * 0.35 +
        Math.sin((bx + bz) * 0.35 + s.progress * Math.PI * 2) * 0.3;

      arr[i3 + 1] = basePositions[i3 + 1] + wave * amp;
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();

    if (groupRef.current) {
      const px = state.pointer.x * 0.35;
      const py = state.pointer.y * 0.2;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        s.x + px,
        0.05
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        s.y + py,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        s.rotY + state.pointer.x * 0.12,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        s.rotZ,
        0.05
      );
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015;
    }
  });

  const prismNodes = useMemo(
    () => [
      { pos: [-4.2, 1.35, -1.2], scale: [0.95, 0.22, 0.65], rot: [0.2, 0.5, -0.15] },
      { pos: [3.9, 1.75, -2.1], scale: [1.15, 0.2, 0.7], rot: [-0.25, -0.6, 0.2] },
      { pos: [0.4, 2.25, -3.0], scale: [0.75, 0.45, 0.45], rot: [0.4, 0.3, 0.1] },
      { pos: [-2.1, -1.2, 1.4], scale: [0.65, 0.18, 0.55], rot: [0.15, 0.9, -0.1] },
    ],
    []
  );

  const linkLines = useMemo(
    () => [
      [
        [-4.2, 1.35, -1.2],
        [0.4, 2.25, -3.0],
        [3.9, 1.75, -2.1],
      ],
      [
        [-4.2, 1.35, -1.2],
        [-2.1, -1.2, 1.4],
      ],
    ],
    []
  );

  return (
    <group ref={groupRef} position={[0, -1.35, -1.5]}>
      {/* Flowing 3D Wireframe Ribbon */}
      <mesh ref={wireRef} geometry={geometry}>
        <meshStandardMaterial
          color="#0284c7"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Luminous Data Nodes on the Wave */}
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          color="#0ea5e9"
          size={0.075}
          transparent
          opacity={0.65}
          sizeAttenuation
        />
      </points>

      {/* Floating Glass Control Tiles (no sphere/globe) */}
      {prismNodes.map((node, i) => (
        <Float
          key={i}
          speed={1.6 + i * 0.25}
          rotationIntensity={0.35}
          floatIntensity={0.5}
        >
          <mesh position={node.pos} rotation={node.rot} scale={node.scale}>
            <boxGeometry args={[1, 1, 1]} />
            <meshPhysicalMaterial
              color={i % 2 === 0 ? "#e0f2fe" : "#bae6fd"}
              roughness={0.18}
              metalness={0.05}
              transparent
              opacity={0.55}
            />
          </mesh>
        </Float>
      ))}

      {/* Subtle Telemetry Connectors */}
      {linkLines.map((pts, idx) => (
        <Line
          key={idx}
          points={pts}
          color="#38bdf8"
          lineWidth={1}
          transparent
          opacity={0.35}
        />
      ))}
    </group>
  );
}

export default function SecMento3DBackground() {
  const scrollState = useRef({
    progress: 0,
    x: 0,
    y: -1.35,
    rotY: 0,
    rotZ: 0,
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        onUpdate: (self) => {
          const p = self.progress;
          scrollState.current.progress = p;
          scrollState.current.x = Math.sin(p * Math.PI * 2) * 1.6;
          scrollState.current.y = -1.35 + Math.sin(p * Math.PI) * 0.9;
          scrollState.current.rotY = p * Math.PI * 0.85;
          scrollState.current.rotZ = (p - 0.5) * 0.24;
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 2.2, 8.5], fov: 46 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.25} color="#f8fafc" />
        <directionalLight position={[5, 10, 6]} intensity={1.3} color="#e0f2fe" />
        <pointLight position={[-6, 2, 4]} intensity={1.1} color="#0284c7" />
        <WaveMatrixField scrollState={scrollState} />
      </Canvas>
    </div>
  );
}
