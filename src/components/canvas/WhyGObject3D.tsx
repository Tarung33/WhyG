import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

function HybridWhyGModel() {
  const meshRef = useRef<THREE.Group>(null);
  const goldCoreRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const particlesRef = useRef<THREE.Group>(null);

  // Mouse perspective offset state
  const mouse = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    // Mouse tracking
    mouse.current.x = (state.pointer.x * Math.PI) / 6;
    mouse.current.y = (state.pointer.y * Math.PI) / 6;

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        mouse.current.y,
        0.05
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        meshRef.current.rotation.y + mouse.current.x * 0.05,
        0.05
      );
    }

    if (goldCoreRef.current) {
      goldCoreRef.current.rotation.z += 0.01;
    }

    // Detached pixel expansion on hover proximity
    if (particlesRef.current) {
      particlesRef.current.children.forEach((child, i) => {
        const targetRadius = hovered ? 2.4 + (i % 3) * 0.4 : 1.2 + (i % 2) * 0.2;
        const currentPos = child.position;
        currentPos.x = THREE.MathUtils.lerp(currentPos.x, (Math.sin(i + state.clock.elapsedTime) * targetRadius), 0.05);
        currentPos.y = THREE.MathUtils.lerp(currentPos.y, (Math.cos(i + state.clock.elapsedTime) * targetRadius), 0.05);
      });
    }
  });

  return (
    <group
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.08 : 1}
    >
      {/* Outer Question-G Curved Torus Loop */}
      <mesh position={[0, 0.2, 0]}>
        <torusGeometry args={[1.2, 0.28, 32, 64, Math.PI * 1.55]} />
        <meshStandardMaterial
          color="#0A0A0A"
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>

      {/* Vertical Stem of G */}
      <mesh position={[1.2, -0.4, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 1.4, 32]} />
        <meshStandardMaterial
          color="#171717"
          roughness={0.3}
        />
      </mesh>

      {/* Horizontal Bar forming G & ? hook */}
      <mesh position={[0.6, -0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.24, 0.24, 1.2, 32]} />
        <meshStandardMaterial
          color="#0A0A0A"
          roughness={0.2}
        />
      </mesh>

      {/* Inner Signature Gold Core Dot/Sphere */}
      <mesh ref={goldCoreRef} position={[0, -0.2, 0]}>
        <icosahedronGeometry args={[0.55, 2]} />
        <meshStandardMaterial
          color="#C89B3C"
          roughness={0.15}
          metalness={0.85}
          emissive="#927029"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Detachable Square Pixel Particles */}
      <group ref={particlesRef}>
        {Array.from({ length: 12 }).map((_, idx) => (
          <mesh
            key={idx}
            position={[
              Math.sin(idx) * 1.4,
              Math.cos(idx) * 1.4,
              (idx % 2 === 0 ? 0.3 : -0.3)
            ]}
          >
            <boxGeometry args={[0.12, 0.12, 0.12]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#C89B3C' : '#0A0A0A'}
              roughness={0.2}
              metalness={idx % 3 === 0 ? 0.8 : 0.1}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export const WhyGObject3D: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[340px] flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 8, 5]} intensity={1.5} color="#FFFFFF" />
        <pointLight position={[-4, -4, 2]} intensity={0.8} color="#C89B3C" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.6}>
          <HybridWhyGModel />
        </Float>
      </Canvas>
    </div>
  );
};
