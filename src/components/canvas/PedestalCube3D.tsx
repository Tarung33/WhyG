import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

interface Props {
  onCrack: () => void;
}

function InteractivePedestalCube({ onCrack }: Props) {
  const cubeRef = useRef<THREE.Group>(null);
  const coreLightRef = useRef<THREE.PointLight>(null);
  const [hovered, setHovered] = useState(false);
  const [cracked, setCracked] = useState(false);

  useFrame((state) => {
    // Vibration effect when hovered
    if (hovered && !cracked && cubeRef.current) {
      cubeRef.current.position.x = (Math.random() - 0.5) * 0.08;
      cubeRef.current.position.y = (Math.random() - 0.5) * 0.08;
    } else if (cubeRef.current) {
      cubeRef.current.position.x = THREE.MathUtils.lerp(cubeRef.current.position.x, 0, 0.1);
      cubeRef.current.position.y = THREE.MathUtils.lerp(cubeRef.current.position.y, 0, 0.1);
      cubeRef.current.rotation.y += 0.005;
    }

    if (coreLightRef.current) {
      coreLightRef.current.intensity = cracked ? 8 : 0.2;
    }
  });

  const handleClick = () => {
    if (cracked) return;
    setCracked(true);
    onCrack();

    // Reconstruct after 3.5 seconds
    setTimeout(() => {
      setCracked(false);
    }, 3500);
  };

  return (
    <group position={[0, -0.2, 0]}>
      
      {/* Pedestal Base */}
      <mesh position={[0, -1.6, 0]}>
        <cylinderGeometry args={[1.5, 1.7, 0.6, 32]} />
        <meshStandardMaterial color="#E5E5E2" roughness={0.4} />
      </mesh>
      
      <mesh position={[0, -1.1, 0]}>
        <cylinderGeometry args={[1.2, 1.4, 0.4, 32]} />
        <meshStandardMaterial color="#6B6B68" roughness={0.3} />
      </mesh>

      {/* Interactive Cube Group */}
      <group
        ref={cubeRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={handleClick}
      >
        {/* Core Gold Point Light inside Cube */}
        <pointLight ref={coreLightRef} color="#E2BD67" distance={4} />

        {/* Cracked / Fractured Pieces */}
        {/* Piece 1: Top-Left */}
        <mesh position={cracked ? [-0.6, 0.7, 0.5] : [0, 0, 0]} rotation={cracked ? [0.4, -0.4, 0] : [0, 0, 0]}>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial color={cracked ? '#171717' : '#6B6B68'} roughness={0.3} />
        </mesh>

        {/* Piece 2: Bottom-Right */}
        <mesh position={cracked ? [0.6, -0.5, -0.4] : [0, 0, 0]} rotation={cracked ? [-0.3, 0.5, 0] : [0, 0, 0]}>
          <boxGeometry args={[0.95, 0.95, 0.95]} />
          <meshStandardMaterial color={cracked ? '#171717' : '#6B6B68'} roughness={0.3} />
        </mesh>

        {/* Revealed Gold Question Mark Inside */}
        {cracked && (
          <Float speed={5} rotationIntensity={1} floatIntensity={1}>
            <Text
              position={[0, 0, 0]}
              fontSize={1.2}
              color="#C89B3C"
            >
              ?
            </Text>
          </Float>
        )}
      </group>
    </group>
  );
}

export const PedestalCube3D: React.FC<Props> = ({ onCrack }) => {
  return (
    <div className="w-full h-[360px] flex items-center justify-center cursor-pointer">
      <Canvas camera={{ position: [0, 1, 4.5], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 4]} intensity={1.2} color="#FFFFFF" />
        <InteractivePedestalCube onCrack={onCrack} />
      </Canvas>
    </div>
  );
};
