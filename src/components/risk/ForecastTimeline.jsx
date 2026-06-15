import React from 'react';
// 72-hour hour-by-hour risk score chart (Recharts LineChart)
// import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
export default function ForecastTimeline({ data = [] }) {
  // data: [{ hour: '6h', score: 42 }, ...]
  return (
    <div className="forecast-timeline">
      <h3>৭২ ঘণ্টার পূর্বাভাস / 72-Hour Forecast</h3>
      {/* TODO: Replace with Recharts LineChart */}
      <pre style={{ fontSize: 11 }}>{JSON.stringify(data.slice(0, 3), null, 2)}</pre>
    </div>
  );
}
