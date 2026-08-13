import React, { useState } from 'react';
import * as THREE from 'three';

export default function CabinSeatMap({
  seats = [],
  selectedSeatId,
  onSelectSeat,
  onHoverSeat,
  classFilter = 'all'
}) {
  const [hoveredId, setHoveredId] = useState(null);

  // Filter seats if a specific cabin class tab is active
  const visibleSeats = seats.filter(seat => {
    if (classFilter === 'all') return true;
    return seat.class === classFilter;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Cabin Aisle Floor & Interior Walls */}
      <mesh position={[0, -0.4, -13.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.0, 32]} />
        <meshStandardMaterial color="#0F172A" metalness={0.5} roughness={0.7} />
      </mesh>

      {/* Illuminated LED Aisle Carpet Strip */}
      <mesh position={[0, -0.39, -13.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.3, 32]} />
        <meshBasicMaterial color="#00F2FE" transparent opacity={0.4} />
      </mesh>

      {/* Render Each 3D Seat */}
      {visibleSeats.map((seat) => {
        const isSelected = selectedSeatId === seat.id;
        const isOccupied = seat.status === 'occupied';
        const isHovered = hoveredId === seat.id;

        // Visual Styling per seat state
        let primaryColor = '#1E293B';
        let emissiveColor = '#000000';
        let emissiveIntensity = 0;
        let metalness = 0.4;
        let roughness = 0.3;

        if (isOccupied) {
          primaryColor = '#334155';
          emissiveColor = '#7F1D1D';
          emissiveIntensity = 0.3;
        } else if (isSelected) {
          primaryColor = '#00F2FE';
          emissiveColor = '#00F2FE';
          emissiveIntensity = 1.0;
        } else if (isHovered) {
          primaryColor = '#38BDF8';
          emissiveColor = '#38BDF8';
          emissiveIntensity = 0.5;
        } else {
          // Available seats based on class
          if (seat.class === 'first') {
            primaryColor = '#0284C7';
            emissiveColor = '#0369A1';
            emissiveIntensity = 0.25;
          } else if (seat.class === 'business') {
            primaryColor = '#0D9488';
            emissiveColor = '#0F766E';
            emissiveIntensity = 0.2;
          } else {
            primaryColor = '#334155';
            emissiveColor = '#0284C7';
            emissiveIntensity = 0.15;
          }
        }

        const scaleMultiplier = isSelected ? 1.15 : isHovered ? 1.08 : 1.0;

        return (
          <group
            key={seat.id}
            position={seat.position}
            scale={[scaleMultiplier, scaleMultiplier, scaleMultiplier]}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredId(seat.id);
              if (onHoverSeat) onHoverSeat(seat, e);
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              setHoveredId(null);
              if (onHoverSeat) onHoverSeat(null, e);
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (!isOccupied && onSelectSeat) {
                onSelectSeat(seat);
              }
            }}
          >
            {/* SEAT BASE & CUSHION */}
            <mesh position={[0, 0.2, 0]}>
              <boxGeometry args={[seat.class === 'first' ? 0.9 : seat.class === 'business' ? 0.75 : 0.65, 0.15, 0.65]} />
              <meshStandardMaterial
                color={primaryColor}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
                metalness={metalness}
                roughness={roughness}
              />
            </mesh>

            {/* SEAT BACKREST */}
            <mesh position={[0, 0.6, -0.28]} rotation={[0.08, 0, 0]}>
              <boxGeometry args={[seat.class === 'first' ? 0.88 : seat.class === 'business' ? 0.72 : 0.62, 0.85, 0.12]} />
              <meshStandardMaterial
                color={primaryColor}
                emissive={emissiveColor}
                emissiveIntensity={emissiveIntensity}
                metalness={metalness}
                roughness={roughness}
              />
            </mesh>

            {/* HEADREST */}
            <mesh position={[0, 1.05, -0.32]}>
              <boxGeometry args={[seat.class === 'first' ? 0.7 : 0.5, 0.22, 0.14]} />
              <meshStandardMaterial
                color={isSelected ? '#00F2FE' : '#64748B'}
                emissive={isSelected ? '#00F2FE' : '#000000'}
                emissiveIntensity={isSelected ? 0.8 : 0}
              />
            </mesh>

            {/* BACKREST INFLIGHT DISPLAY SCREEN */}
            <mesh position={[0, 0.6, -0.35]}>
              <planeGeometry args={[seat.class === 'first' ? 0.7 : 0.45, seat.class === 'first' ? 0.45 : 0.3]} />
              <meshBasicMaterial color={isSelected ? '#00F2FE' : isOccupied ? '#1E293B' : '#0284C7'} />
            </mesh>

            {/* ARMRESTS */}
            <mesh position={[-0.38, 0.32, 0]}>
              <boxGeometry args={[0.08, 0.08, 0.6]} />
              <meshStandardMaterial color="#475569" />
            </mesh>
            <mesh position={[0.38, 0.32, 0]}>
              <boxGeometry args={[0.08, 0.08, 0.6]} />
              <meshStandardMaterial color="#475569" />
            </mesh>

            {/* FIRST CLASS / BUSINESS SUITE PARTITION SHELL */}
            {(seat.class === 'first' || seat.class === 'business') && (
              <mesh position={[0, 0.5, -0.36]}>
                <boxGeometry args={[seat.class === 'first' ? 1.05 : 0.85, 1.1, 0.05]} />
                <meshPhysicalMaterial
                  color="#1E293B"
                  transmission={0.3}
                  transparent
                  opacity={0.8}
                  roughness={0.2}
                />
              </mesh>
            )}

            {/* 3D SEAT NUMBER TEXT BADGE FLOATING ABOVE SEAT */}
            {(isHovered || isSelected) && (
              <mesh position={[0, 1.35, -0.2]}>
                <sphereGeometry args={[0.15, 16, 16]} />
                <meshBasicMaterial color={isSelected ? '#00F2FE' : '#38BDF8'} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}
