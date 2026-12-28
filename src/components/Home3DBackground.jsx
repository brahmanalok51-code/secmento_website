import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function IsometricStackScene({ scrollRef }) {
  const stackRef = useRef();
  const layerRefs = useRef([]);

  const layers = useMemo(
    () => [
      { baseY: -1.35, color: "#e0f2fe", border: "#0284c7", scale: [4.8, 0.14, 3.2] },
      { baseY: -0.45, color: "#bae6fd", border: "#0ea5e9", scale: [4.2, 0.14, 2.8] },
      { baseY: 0.45, color: "#f0f9ff", border: "#38bdf8", scale: [3.6, 0.14, 2.4] },
      { baseY: 1.35, color: "#dbeafe", border: "#0369a1", scale: [3.0, 0.14, 2.0] },
    ],
    []
  );

  const pillars = useMemo(
    () => [
      [-1.4, 0, -0.8],
      [1.3, 0, -0.6],
      [0.1, 0, 0.9],
    ],
    []
  );

  useFrame((state, delta) => {
    const s = scrollRef.current;
    const t = state.clock.elapsedTime;

    if (stackRef.current) {
      const targetRotY = -0.55 + s.progress * Math.PI * 0.75 + state.pointer.x * 0.2;
      const targetRotX = 0.32 + state.pointer.y * 0.12;
      const targetX = THREE.MathUtils.lerp(2.2, -2.0, s.progress);

      stackRef.current.rotation.y = THREE.MathUtils.lerp(
        stackRef.current.rotation.y,
        targetRotY,
        0.05
      );
      stackRef.current.rotation.x = THREE.MathUtils.lerp(
        stackRef.current.rotation.x,
        targetRotX,
        0.05
      );
      stackRef.current.position.x = THREE.MathUtils.lerp(
        stackRef.current.position.x,
        targetX,
        0.05
      );
      stackRef.current.position.y = Math.sin(t * 0.8) * 0.15;
    }

    // Scroll karte hi plates upar-neeche spread (explode) hoti hain
    const spread = 1 + s.progress * 0.65;
    layerRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const targetY = layers[idx].baseY * spread;
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 0.08);
      mesh.rotation.z = Math.sin(t * 0.6 + idx) * 0.025;
    });
  });

  return (
    <group ref={stackRef} position={[2.2, 0, -1.2]} rotation={[0.32, -0.55, 0]}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.25}>
        {layers.map((layer, idx) => (
          <RoundedBox
            key={layer.baseY}
            ref={(el) => {
              layerRefs.current[idx] = el;
            }}
            args={layer.scale}
            radius={0.06}
            smoothness={4}
            position={[0, layer.baseY, 0]}
          >
            <meshPhysicalMaterial
              color={layer.color}
              roughness={0.2}
              metalness={0.05}
              transparent
              opacity={0.48}
            />
          </RoundedBox>
        ))}

        {/* Vertical Audit Pillars connecting the layers */}
        {pillars.map(([x, , z], i) => (
          <mesh key={i} position={[x, 0, z]}>
            <cylinderGeometry args={[0.035, 0.035, 3.6 + scrollRef.current.progress * 1.4, 12]} />
            <meshStandardMaterial
              color="#0284c7"
              transparent
              opacity={0.35}
            />
          </mesh>
        ))}
      </Float>
    </group>
  );
}

export default function About3DBackground() {
  const scrollRef = useRef({ progress: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        onUpdate: (self) => {
          scrollRef.current.progress = self.progress;
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-80"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.2, 8.2], fov: 44 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.3} color="#f8fafc" />
        <directionalLight position={[6, 9, 6]} intensity={1.35} color="#e0f2fe" />
        <pointLight position={[-6, -2, 5]} intensity={1.0} color="#0284c7" />
        <IsometricStackScene scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}
