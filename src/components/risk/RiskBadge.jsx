import React from 'react';
// Color-coded pill: Safe / Watch / Warning / Emergency
const CONFIG = {
  safe:      { label: 'Safe / নিরাপদ',           className: 'badge-safe' },
  watch:     { label: 'Watch / সতর্ক',            className: 'badge-watch' },
  warning:   { label: 'Warning / সতর্কতা',        className: 'badge-warning' },
  emergency: { label: 'Emergency / জরুরি অবস্থা', className: 'badge-emergency' },
};
export default function RiskBadge({ level = 'safe' }) {
  const { label, className } = CONFIG[level] ?? CONFIG.safe;
  return <span className={`risk-badge ${className}`}>{label}</span>;
}
