import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function AirplaneModel({ viewMode = 'exterior' }) {
  const planeRef = useRef();
  const leftTurbineRef = useRef();
  const rightTurbineRef = useRef();

  useFrame((state, delta) => {
    // Spin turbine engines
    if (leftTurbineRef.current && rightTurbineRef.current) {
      leftTurbineRef.current.rotation.z += delta * 15;
      rightTurbineRef.current.rotation.z += delta * 15;
    }

    // Subtle ambient flight bobbing in exterior mode
    if (planeRef.current && viewMode === 'exterior') {
      planeRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.15;
      planeRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8) * 0.03;
      planeRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 1.2) * 0.02;
    }
  });

  return (
    <group ref={planeRef} position={[0, 0, 0]} scale={viewMode === 'cabin' ? 1.0 : 0.85}>
      {/* --- FUSELAGE (MAIN BODY) --- */}
      {/* Nose Cone */}
      <mesh position={[0, 0.2, 8.2]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[1.25, 2.5, 32]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Cockpit Windshield */}
      <mesh position={[0, 0.6, 7.6]} rotation={[-0.4, 0, 0]}>
        <boxGeometry args={[1.3, 0.7, 1.2]} />
        <meshPhysicalMaterial
          color="#00F2FE"
          transmission={0.9}
          opacity={1}
          transparent
          roughness={0.1}
          ior={1.5}
          thickness={0.5}
        />
      </mesh>

      {/* Main Fuselage Body */}
      <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 14, 32]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.65} roughness={0.25} />
      </mesh>

      {/* Fuselage Top Glass Canopy Overlay (Visual indicator for 3D interior) */}
      {viewMode === 'cabin' && (
        <mesh position={[0, 1.26, -0.5]}>
          <boxGeometry args={[2.2, 0.05, 12]} />
          <meshPhysicalMaterial
            color="#00F2FE"
            transmission={0.95}
            transparent
            opacity={0.35}
            roughness={0.05}
          />
        </mesh>
      )}

      {/* Tail Cone */}
      <mesh position={[0, 0.4, -8.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[1.25, 2.8, 32]} />
        <meshStandardMaterial color="#94A3B8" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Vertical Tail Stabilizer */}
      <group position={[0, 2.2, -7.5]} rotation={[0.3, 0, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.15, 3.2, 2.5]} />
          <meshStandardMaterial color="#0284C7" metalness={0.5} roughness={0.3} />
        </mesh>
        {/* Tail Logo Glow Badge */}
        <mesh position={[0.09, 0.4, 0]}>
          <circleGeometry args={[0.6, 32]} />
          <meshBasicMaterial color="#00F2FE" />
        </mesh>
        <mesh position={[-0.09, 0.4, 0]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[0.6, 32]} />
          <meshBasicMaterial color="#00F2FE" />
        </mesh>
      </group>

      {/* Horizontal Tail Fins */}
      <mesh position={[0, 0.5, -8.2]} rotation={[0, 0, 0]}>
        <boxGeometry args={[6.5, 0.1, 1.5]} />
        <meshStandardMaterial color="#64748B" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* --- SWEPT WINGS --- */}
      {/* Main Wing Span */}
      <group position={[0, -0.2, 0]}>
        {/* Left Wing */}
        <mesh position={[-5.8, 0, -0.5]} rotation={[0, 0.25, -0.05]}>
          <boxGeometry args={[10, 0.18, 3.2]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.2} />
        </mesh>
        {/* Right Wing */}
        <mesh position={[5.8, 0, -0.5]} rotation={[0, -0.25, 0.05]}>
          <boxGeometry args={[10, 0.18, 3.2]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.7} roughness={0.2} />
        </mesh>

        {/* Winglets (Red & Green Nav Lights) */}
        {/* Left Winglet */}
        <mesh position={[-10.6, 0.6, -1.2]} rotation={[0, 0.2, 0.6]}>
          <boxGeometry args={[0.1, 1.4, 0.8]} />
          <meshStandardMaterial color="#0284C7" />
        </mesh>
        <mesh position={[-10.7, 1.2, -1.2]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#EF4444" /> {/* Red Port Light */}
        </mesh>

        {/* Right Winglet */}
        <mesh position={[10.6, 0.6, -1.2]} rotation={[0, -0.2, -0.6]}>
          <boxGeometry args={[0.1, 1.4, 0.8]} />
          <meshStandardMaterial color="#0284C7" />
        </mesh>
        <mesh position={[10.7, 1.2, -1.2]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshBasicMaterial color="#10B981" /> {/* Green Starboard Light */}
        </mesh>
      </group>

      {/* --- TURBOFAN ENGINES --- */}
      {/* Left Engine */}
      <group position={[-3.2, -1.0, 1.2]}>
        {/* Engine Nacelle */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.85, 0.75, 2.8, 32]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Front Fan Blades Container */}
        <mesh ref={leftTurbineRef} position={[0, 0, 1.41]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 16]} />
          <meshStandardMaterial color="#00F2FE" emissive="#00F2FE" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* Right Engine */}
      <group position={[3.2, -1.0, 1.2]}>
        {/* Engine Nacelle */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.85, 0.75, 2.8, 32]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Front Fan Blades Container */}
        <mesh ref={rightTurbineRef} position={[0, 0, 1.41]}>
          <cylinderGeometry args={[0.8, 0.8, 0.1, 16]} />
          <meshStandardMaterial color="#00F2FE" emissive="#00F2FE" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* --- PASSENGER WINDOWS WITH WARM INTERIOR LIGHT GLOW --- */}
      {Array.from({ length: 14 }).map((_, i) => (
        <group key={`win-${i}`} position={[0, 0.4, -5.5 + i * 0.85]}>
          {/* Left Window */}
          <mesh position={[-1.24, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[0.3, 0.45]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.85} />
          </mesh>
          {/* Right Window */}
          <mesh position={[1.24, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[0.3, 0.45]} />
            <meshBasicMaterial color="#38BDF8" transparent opacity={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
