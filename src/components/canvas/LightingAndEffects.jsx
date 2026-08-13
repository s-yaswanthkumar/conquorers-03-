import React from 'react';
import { Sparkles, Environment } from '@react-three/drei';

export default function LightingAndEffects() {
  return (
    <>
      {/* Ambient Light for balanced overall visibility */}
      <ambientLight intensity={0.8} />

      {/* Main Key Direct Light */}
      <directionalLight
        position={[10, 15, 10]}
        intensity={1.5}
        color="#F8FAFC"
        castShadow
      />

      {/* Cyan Point Light for Neon Rim Reflection */}
      <pointLight
        position={[-8, 6, -5]}
        intensity={3.0}
        color="#00F2FE"
        distance={25}
      />

      {/* Amber/Orange Point Light for Warm Accent Depth */}
      <pointLight
        position={[8, -4, 6]}
        intensity={2.5}
        color="#FF9A8B"
        distance={20}
      />

      {/* Space Particles / Glowing Dust */}
      <Sparkles
        count={120}
        scale={25}
        size={3}
        speed={0.4}
        color="#38BDF8"
        opacity={0.6}
      />
    </>
  );
}
