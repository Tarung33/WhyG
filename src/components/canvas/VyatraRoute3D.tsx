import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float, Line } from '@react-three/drei';
import * as THREE from 'three';

function InteractiveVyatraPath() {
  const goldDotRef = useRef<THREE.Mesh>(null);
  const routePoints: [number, number, number][] = [
    [-3, -1.2, 0],
    [-1.8, -0.2, 0.4],
    [-0.5, 1.2, -0.2],
    [0.8, -0.6, 0.5],
    [2.0, 0.8, -0.1],
    [3.2, 1.5, 0]
  ];

  useFrame((state) => {
    const t = (Math.sin(state.clock.elapsedTime * 0.8) + 1) / 2; // 0 to 1 smooth loop
    if (goldDotRef.current) {
      const segmentCount = routePoints.length - 1;
      const scaledT = t * segmentCount;
      const index = Math.floor(scaledT);
      const subT = scaledT - index;

      const p1 = routePoints[Math.min(index, segmentCount)];
      const p2 = routePoints[Math.min(index + 1, segmentCount)];

      goldDotRef.current.position.x = THREE.MathUtils.lerp(p1[0], p2[0], subT);
      goldDotRef.current.position.y = THREE.MathUtils.lerp(p1[1], p2[1], subT);
      goldDotRef.current.position.z = THREE.MathUtils.lerp(p1[2], p2[2], subT);
    }
  });

  const landmarks = [
    { label: 'START', pos: routePoints[0] },
    { label: 'CONFUSION', pos: routePoints[1] },
    { label: 'MILESTONE', pos: routePoints[2] },
    { label: 'RECALCULATING', pos: routePoints[3] },
    { label: 'DESTINATION', pos: routePoints[5] }
  ];

  return (
    <group position={[0, 0, 0]}>
      {/* Route Path Line */}
      <Line
        points={routePoints}
        color="#0A0A0A"
        lineWidth={3}
      />

      {/* Traveling Gold Dot */}
      <mesh ref={goldDotRef}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial
          color="#C89B3C"
          emissive="#E2BD67"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Landmark Nodes & Labels */}
      {landmarks.map((lm, idx) => (
        <group key={idx} position={lm.pos}>
          <mesh>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#6B6B68" />
          </mesh>

          <Float speed={2} floatIntensity={0.3}>
            <Text
              position={[0, 0.4, 0]}
              fontSize={0.24}
              color="#0A0A0A"
              anchorX="center"
              anchorY="bottom"
            >
              {lm.label}
            </Text>
          </Float>
        </group>
      ))}
    </group>
  );
}

export const VyatraRoute3D: React.FC = () => {
  return (
    <div className="w-full h-[320px] sm:h-[400px] flex items-center justify-center">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 5, 5]} intensity={1} color="#FFFFFF" />
        <InteractiveVyatraPath />
      </Canvas>
    </div>
  );
};
