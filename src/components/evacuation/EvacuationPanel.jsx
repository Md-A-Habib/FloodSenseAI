import React from 'react';
import SafeZoneList from './SafeZoneList.jsx';
import EvacuationTimer from './EvacuationTimer.jsx';
// Main evacuation guidance panel shown during Warning/Emergency levels
export default function EvacuationPanel({ district, floodEta }) {
  return (
    <div className="evacuation-panel">
      <h2>সরিয়ে নেওয়ার নির্দেশনা / Evacuation Guidance</h2>
      <EvacuationTimer etaHours={floodEta} />
      <SafeZoneList district={district} />
    </div>
  );
}
