import React from 'react';
// Countdown showing estimated hours until floodwater arrives
export default function EvacuationTimer({ etaHours }) {
  if (!etaHours) return null;
  return (
    <div className="evacuation-timer">
      <span className="timer-label">বন্যার আগমনের সময় / Flood ETA</span>
      <span className="timer-value">{etaHours}h</span>
    </div>
  );
}
