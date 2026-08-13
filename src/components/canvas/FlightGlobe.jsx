import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Utility to convert latitude / longitude to 3D Cartesian coordinates on sphere
function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

export default function FlightGlobe({ selectedFlight }) {
  const globeGroupRef = useRef();
  const particleRef = useRef();

  const globeRadius = 3.5;

  // Slow rotation for ambient globe
  useFrame((state, delta) => {
    if (globeGroupRef.current) {
      globeGroupRef.current.rotation.y += delta * 0.08;
    }
  });

  // Calculate 3D Flight Arc Bezier Curve between origin and destination
  const flightArcData = useMemo(() => {
    if (!selectedFlight || !selectedFlight.origin || !selectedFlight.destination) {
      return null;
    }

    const startVec = latLngToVector3(selectedFlight.origin.lat, selectedFlight.origin.lng, globeRadius);
    const endVec = latLngToVector3(selectedFlight.destination.lat, selectedFlight.destination.lng, globeRadius);

    // Calculate mid-point and elevate it above globe surface for curved trajectory arc
    const midVec = new THREE.Vector3().addVectors(startVec, endVec).multiplyScalar(0.5);
    const distance = startVec.distanceTo(endVec);
    midVec.normalize().multiplyScalar(globeRadius + distance * 0.35);

    const curve = new THREE.QuadraticBezierCurve3(startVec, midVec, endVec);
    const points = curve.getPoints(50);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);

    return { startVec, endVec, midVec, curve, points, geometry };
  }, [selectedFlight]);

  // Animate pulse dot along flight path
  useFrame((state) => {
    if (particleRef.current && flightArcData) {
      const time = (state.clock.getElapsedTime() * 0.4) % 1;
      const point = flightArcData.curve.getPoint(time);
      particleRef.current.position.copy(point);
    }
  });

  return (
    <group ref={globeGroupRef} position={[0, 0, 0]}>
      {/* MAIN GLOBE SPHERE */}
      <mesh>
        <sphereGeometry args={[globeRadius, 64, 64]} />
        <meshStandardMaterial
          color="#0F172A"
          roughness={0.7}
          metalness={0.3}
          wireframe={false}
        />
      </mesh>

      {/* CONTINENT / LAT-LONG WIREFRAME MESH OVERLAY */}
      <mesh>
        <sphereGeometry args={[globeRadius + 0.02, 36, 36]} />
        <meshBasicMaterial
          color="#0284C7"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>

      {/* ATMOSPHERIC GLOW HALO */}
      <mesh>
        <sphereGeometry args={[globeRadius + 0.25, 32, 32]} />
        <meshPhysicalMaterial
          color="#00F2FE"
          transmission={0.9}
          transparent
          opacity={0.15}
          roughness={0.1}
          side={THREE.BackSide}
        />
      </mesh>

      {/* FLIGHT TRAJECTORY ARC & CITY PINS */}
      {flightArcData && (
        <>
          {/* Glowing Bezier Line */}
          <line geometry={flightArcData.geometry}>
            <lineBasicMaterial color="#00F2FE" linewidth={3} transparent opacity={0.9} />
          </line>

          {/* Pulse Particle Traveling Along Arc */}
          <mesh ref={particleRef}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color="#FF9A8B" />
          </mesh>

          {/* ORIGIN CITY NODE */}
          <group position={flightArcData.startVec}>
            <mesh>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshBasicMaterial color="#00F2FE" />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.12, 0.2, 32]} />
              <meshBasicMaterial color="#00F2FE" transparent opacity={0.6} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* DESTINATION CITY NODE */}
          <group position={flightArcData.endVec}>
            <mesh>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshBasicMaterial color="#FF9A8B" />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.12, 0.2, 32]} />
              <meshBasicMaterial color="#FF9A8B" transparent opacity={0.6} side={THREE.DoubleSide} />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
}
