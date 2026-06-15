import React from 'react';
import RiskGauge from './RiskGauge.jsx';
import RiskBadge from './RiskBadge.jsx';

// Main card showing the 0–100 flood risk score for the selected location
export default function RiskScoreCard({ score = 0, level = 'safe', district = '' }) {
  return (
    <div className="risk-score-card">
      <h2>{district}</h2>
      <RiskGauge score={score} />
      <RiskBadge level={level} />
      <p className="score-number">{score} / 100</p>
    </div>
  );
}
