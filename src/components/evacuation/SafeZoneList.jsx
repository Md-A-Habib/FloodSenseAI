import React from 'react';
import RouteCard from './RouteCard.jsx';
// Lists nearest safe zones (shelters, schools, high ground) with distance
export default function SafeZoneList({ district }) {
  // TODO: fetch safe zones from evacuation.js getSafeZones(district)
  const zones = [];
  return (
    <div className="safe-zone-list">
      <h3>নিকটতম নিরাপদ স্থান / Nearest Safe Zones</h3>
      {zones.length === 0
        ? <p>লোড হচ্ছে... / Loading...</p>
        : zones.map((z) => <RouteCard key={z.id} zone={z} />)
      }
    </div>
  );
}
