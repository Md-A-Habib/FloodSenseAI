import React from 'react';
// import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

// RiskTrendChart — powered by NASA data, rendered with Recharts
export default function RiskTrendChart({ data = [] }) {
  return (
    <div className="chart-wrapper">
      <h3>RiskTrendChart</h3>
      {/* TODO: Implement Recharts chart with `data` prop */}
      <p style={{ color: '#888', fontSize: 13 }}>Chart renders here — {data.length} data points</p>
    </div>
  );
}
