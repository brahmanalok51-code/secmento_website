import React, { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Torus } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function SecMentoScene() {
  const worldRef = useRef();
  const coreRef = useRef();
  const ringOuterRef = useRef();
  const ringInnerRef = useRef();

  useEffect(() => {
    const world = worldRef.current;
    if (!world) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.4,
        },
      });

      tl.to(world.position, { x: 2.3, y: -0.4, z: -1.2 }, 0)
        .to(world.rotation, { y: Math.PI * 1.25, x: 0.35 }, 0)
        .to(world.position, { x: -2.2, y: 0.25, z: -0.6 }, 0.5)
        .to(world.rotation, { y: Math.PI * 2.5, x: -0.25 }, 0.5);
    });

    return () => ctx.revert();
  }, []);

  useFrame((state, delta) => {
    const pointerX = (state.pointer.x * Math.PI) / 18;
    const pointerY = (state.pointer.y * Math.PI) / 18;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.22;
      coreRef.current.rotation.x += delta * 0.08;
    }
    if (worldRef.current) {
      worldRef.current.rotation.y += (pointerX - worldRef.current.rotation.y) * 0.02;
      worldRef.current.rotation.x += (-pointerY - worldRef.current.rotation.x) * 0.02;
    }
    if (ringOuterRef.current) ringOuterRef.current.rotation.z += delta * 0.18;
    if (ringInnerRef.current) ringInnerRef.current.rotation.z -= delta * 0.24;
  });

  return (
    <group ref={worldRef} position={[0, 0.15, 0]} scale={1.05}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.55}>
        {/* Soft translucent trust core */}
        <mesh>
          <sphereGeometry args={[1.05, 32, 32]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            roughness={0.15}
            metalness={0.05}
            transmission={0.55}
            transparent
            opacity={0.45}
          />
        </mesh>

        {/* Subtle sky-blue security mesh */}
        <mesh ref={coreRef}>
          <icosahedronGeometry args={[1.42, 1]} />
          <meshStandardMaterial
            color="#0284c7"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* Outer orbit ring */}
        <mesh ref={ringOuterRef} rotation={[Math.PI / 2.3, 0.25, 0]}>
          <Torus args={[2.35, 0.02, 16, 100]}>
            <meshStandardMaterial
              color="#0ea5e9"
              roughness={0.3}
              metalness={0.2}
              transparent
              opacity={0.55}
            />
          </Torus>
        </mesh>

        {/* Inner cyan accent ring */}
        <mesh ref={ringInnerRef} rotation={[Math.PI / 1.7, -0.45, 0]}>
          <Torus args={[1.92, 0.015, 16, 100]}>
            <meshStandardMaterial
              color="#38bdf8"
              roughness={0.3}
              metalness={0.2}
              transparent
              opacity={0.45}
            />
          </Torus>
        </mesh>

        {/* Floating audit/control nodes */}
        <mesh position={[2.45, 0.7, 0.3]} rotation={[0.4, 0.6, 0]}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color="#0284c7" roughness={0.25} />
        </mesh>
        <mesh position={[-2.35, -0.75, 0.5]} rotation={[0.2, 0.9, 0]}>
          <boxGeometry args={[0.22, 0.22, 0.22]} />
          <meshStandardMaterial color="#7dd3fc" wireframe />
        </mesh>
      </Float>
    </group>
  );
}

export default function SecMento3DBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.1} color="#f8fafc" />
        <directionalLight position={[6, 8, 6]} intensity={1.4} color="#e0f2fe" />
        <pointLight position={[-8, -4, 5]} intensity={1.2} color="#0284c7" />

        <Sparkles
          count={45}
          scale={9}
          size={2.2}
          speed={0.3}
          opacity={0.45}
          color="#0284c7"
        />

        <SecMentoScene />
      </Canvas>
    </div>
  );
}
