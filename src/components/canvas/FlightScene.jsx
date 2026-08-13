import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

import AirplaneModel from './AirplaneModel';
import CabinSeatMap from './CabinSeatMap';
import FlightGlobe from './FlightGlobe';
import LightingAndEffects from './LightingAndEffects';

// Camera position interpolator component inside Three Canvas
function CameraRig({ viewMode }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(12, 6, 14));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    if (viewMode === 'exterior') {
      targetPos.current.set(10, 5, 12);
      targetLook.current.set(0, 0, 0);
    } else if (viewMode === 'globe') {
      targetPos.current.set(0, 2, 8.5);
      targetLook.current.set(0, 0, 0);
    } else if (viewMode === 'cabin') {
      targetPos.current.set(0, 2.5, 2.0);
      targetLook.current.set(0, -0.5, -8.0);
    }
  }, [viewMode]);

  useFrame((_, delta) => {
    // Lerp camera position
    camera.position.lerp(targetPos.current, delta * 3.5);
    camera.lookAt(targetLook.current);
  });

  return null;
}

export default function FlightScene({
  viewMode = 'exterior',
  selectedFlight,
  seats = [],
  selectedSeatId,
  onSelectSeat,
  onHoverSeat,
  classFilter = 'all'
}) {
  return (
    <div className="relative w-full h-full min-h-[500px]">
      <Canvas
        camera={{ position: [10, 5, 12], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
        <CameraRig viewMode={viewMode} />
        <LightingAndEffects />

        {/* VIEW MODE 1: EXTERIOR AIRPLANE 3D */}
        {viewMode === 'exterior' && (
          <AirplaneModel viewMode="exterior" />
        )}

        {/* VIEW MODE 2: FLIGHT GLOBE ROUTE ARC 3D */}
        {viewMode === 'globe' && (
          <FlightGlobe selectedFlight={selectedFlight} />
        )}

        {/* VIEW MODE 3: INTERACTIVE CABIN SEAT MAP 3D */}
        {viewMode === 'cabin' && (
          <>
            <AirplaneModel viewMode="cabin" />
            <CabinSeatMap
              seats={seats}
              selectedSeatId={selectedSeatId}
              onSelectSeat={onSelectSeat}
              onHoverSeat={onHoverSeat}
              classFilter={classFilter}
            />
          </>
        )}

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          maxDistance={ viewMode === 'globe' ? 14 : viewMode === 'cabin' ? 18 : 22 }
          minDistance={ viewMode === 'cabin' ? 1.5 : 3.5 }
          maxPolarAngle={Math.PI / 2 + 0.1}
        />
      </Canvas>
    </div>
  );
}
