import React from 'react';
// Single safe zone card: name, distance, direction, capacity
export default function RouteCard({ zone }) {
  return (
    <div className="route-card">
      <strong>{zone.name}</strong>
      <span>{zone.distance} km</span>
      <span>{zone.direction}</span>
      <span>ধারণক্ষমতা / Capacity: {zone.capacity}</span>
    </div>
  );
}
