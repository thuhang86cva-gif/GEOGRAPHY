import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Text, Float } from '@react-three/drei';
import * as THREE from 'three';

interface EarthModelProps {
  showLayers: boolean;
  rotationSpeed: number;
}

export const EarthModel: React.FC<EarthModelProps> = ({ showLayers, rotationSpeed }) => {
  const earthRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * rotationSpeed;
    }
  });

  const layers = useMemo(() => [
    { name: 'Nhân trong (Inner Core)', radius: 0.5, color: '#ffeb3b', description: 'Rắn, chủ yếu là sắt và niken.' },
    { name: 'Nhân ngoài (Outer Core)', radius: 1.2, color: '#fbc02d', description: 'Lỏng, tạo ra từ trường Trái Đất.' },
    { name: 'Manti (Mantle)', radius: 2.2, color: '#e64a19', description: 'Chiếm 80% thể tích Trái Đất.' },
    { name: 'Vỏ Trái Đất (Crust)', radius: 2.5, color: '#4caf50', description: 'Lớp mỏng nhất, nơi chúng ta sinh sống.' },
  ], []);

  return (
    <group ref={earthRef}>
      {showLayers ? (
        layers.map((layer, index) => (
          <group key={layer.name}>
            <Sphere args={[layer.radius, 64, 64]}>
              <meshStandardMaterial 
                color={layer.color} 
                transparent 
                opacity={index === layers.length - 1 ? 0.3 : 0.8} 
                wireframe={index === layers.length - 1}
              />
            </Sphere>
            {index === layers.length - 1 && (
              <Sphere args={[layer.radius, 64, 64]}>
                <meshStandardMaterial color="#2196f3" transparent opacity={0.4} />
              </Sphere>
            )}
          </group>
        ))
      ) : (
        <group>
          {/* Simple Earth View */}
          <Sphere args={[2.5, 64, 64]}>
            <meshStandardMaterial color="#2196f3" />
          </Sphere>
          {/* Continents placeholder */}
          <Sphere args={[2.51, 64, 64]}>
            <meshStandardMaterial color="#4caf50" transparent opacity={0.6} wireframe />
          </Sphere>
        </group>
      )}
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
    </group>
  );
};
