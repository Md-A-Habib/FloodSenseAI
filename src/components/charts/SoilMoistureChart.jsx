import React from 'react';
// import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

// SoilMoistureChart — powered by NASA data, rendered with Recharts
export default function SoilMoistureChart({ data = [] }) {
  return (
    <div className="chart-wrapper">
      <h3>SoilMoistureChart</h3>
      {/* TODO: Implement Recharts chart with `data` prop */}
      <p style={{ color: '#888', fontSize: 13 }}>Chart renders here — {data.length} data points</p>
    </div>
  );
}
