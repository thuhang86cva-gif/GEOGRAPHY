import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, PerspectiveCamera, Html } from '@react-three/drei';
import { EarthModel } from './EarthModel';
import { AtmosphereModel } from './AtmosphereModel';

interface SimulationContainerProps {
  mode: 'earth' | 'atmosphere';
  showLayers: boolean;
  rotationSpeed: number;
}

export const SimulationContainer: React.FC<SimulationContainerProps> = ({ mode, showLayers, rotationSpeed }) => {
  return (
    <div className="w-full h-full bg-[#020617] overflow-hidden relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#0c4a6e_0%,#020617_80%)] pointer-events-none" />
      
      <Canvas shadows dpr={[1, 2]} gl={{ alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
        <OrbitControls enablePan={false} minDistance={4} maxDistance={15} />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <Suspense fallback={
          <Html center>
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-blue-400 text-xs font-bold uppercase tracking-widest">Đang tải mô hình...</p>
            </div>
          </Html>
        }>
          {mode === 'earth' && (
            <EarthModel showLayers={showLayers} rotationSpeed={rotationSpeed} />
          )}
          {mode === 'atmosphere' && (
            <AtmosphereModel />
          )}
        </Suspense>

        <fog attach="fog" args={['#0c4a6e', 10, 25]} />
      </Canvas>
      
      <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md p-3 rounded-lg border border-white/10 text-white text-xs pointer-events-none">
        <p>Sử dụng chuột để xoay và phóng to/thu nhỏ</p>
      </div>
    </div>
  );
};
