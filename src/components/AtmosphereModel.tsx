import React, { useMemo } from 'react';
import { Sphere, Text } from '@react-three/drei';

export const AtmosphereModel: React.FC = () => {
  const atmosphereLayers = useMemo(() => [
    { name: 'Đối lưu (Troposphere)', height: 2.8, color: '#bbdefb', opacity: 0.4, info: '0-16km: Nơi diễn ra các hiện tượng thời tiết.' },
    { name: 'Bình lưu (Stratosphere)', height: 3.5, color: '#90caf9', opacity: 0.3, info: '16-50km: Chứa lớp Ozon bảo vệ Trái Đất.' },
    { name: 'Trung lưu (Mesosphere)', height: 4.5, color: '#64b5f6', opacity: 0.2, info: '50-85km: Nơi các thiên thạch bốc cháy.' },
    { name: 'Nhiệt lưu (Thermosphere)', height: 6.0, color: '#42a5f5', opacity: 0.1, info: '85-600km: Nơi có cực quang và vệ tinh.' },
  ], []);

  return (
    <group>
      {/* Earth at center */}
      <Sphere args={[2.5, 32, 32]}>
        <meshStandardMaterial color="#1565c0" />
      </Sphere>

      {atmosphereLayers.map((layer, index) => (
        <group key={layer.name}>
          <Sphere args={[layer.height, 64, 64]}>
            <meshStandardMaterial 
              color={layer.color} 
              transparent 
              opacity={layer.opacity} 
              side={2} // DoubleSide
            />
          </Sphere>
          <Text
            position={[0, layer.height + 0.2, 0]}
            fontSize={0.2}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            {layer.name}
          </Text>
        </group>
      ))}
      
      <ambientLight intensity={0.7} />
      <pointLight position={[10, 10, 10]} />
    </group>
  );
};
