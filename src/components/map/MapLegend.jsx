import React from 'react';
// Color key overlay on the map: Safe (green), Watch (yellow), Warning (orange), Emergency (red)
export default function MapLegend() {
  const levels = [
    { label: 'Safe',      color: '#16a34a' },
    { label: 'Watch',     color: '#ca8a04' },
    { label: 'Warning',   color: '#ea580c' },
    { label: 'Emergency', color: '#dc2626' },
  ];
  return (
    <div className="map-legend">
      {levels.map(({ label, color }) => (
        <div key={label} className="legend-item">
          <span style={{ background: color }} />
          {label}
        </div>
      ))}
    </div>
  );
}
