import React from 'react';
// Color-coded icon for Safe / Watch / Warning / Emergency severity levels
const ICONS = { safe: '🟢', watch: '🟡', warning: '🟠', emergency: '🔴' };
export default function AlertSeverityIcon({ level = 'safe' }) {
  return <span className="severity-icon" aria-label={level}>{ICONS[level] ?? '⚪'}</span>;
}
