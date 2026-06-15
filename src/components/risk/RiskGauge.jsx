import React from 'react';
// SVG semicircle gauge visualizing the 0–100 flood risk score
export default function RiskGauge({ score = 0 }) {
  const angle = (score / 100) * 180;
  // TODO: Draw SVG arc with needle rotating to `angle`
  return (
    <svg viewBox="0 0 200 110" width="200">
      <path d="M10 100 A90 90 0 0 1 190 100" fill="none" stroke="#e5e7eb" strokeWidth="16" strokeLinecap="round" />
      {/* colored arc based on score */}
      <text x="100" y="95" textAnchor="middle" fontSize="28" fontWeight="bold">{score}</text>
    </svg>
  );
}
