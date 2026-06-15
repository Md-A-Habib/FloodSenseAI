import React from 'react';
// import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

// WaterLevelChart — powered by NASA data, rendered with Recharts
export default function WaterLevelChart({ data = [] }) {
  return (
    <div className="chart-wrapper">
      <h3>WaterLevelChart</h3>
      {/* TODO: Implement Recharts chart with `data` prop */}
      <p style={{ color: '#888', fontSize: 13 }}>Chart renders here — {data.length} data points</p>
    </div>
  );
}
