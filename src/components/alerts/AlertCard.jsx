import React from 'react';
import AlertSeverityIcon from './AlertSeverityIcon.jsx';
// Single alert list item with severity, district, time, and message
export default function AlertCard({ alert }) {
  return (
    <div className={`alert-card alert-${alert.level}`}>
      <AlertSeverityIcon level={alert.level} />
      <div className="alert-body">
        <strong>{alert.district}</strong>
        <p>{alert.message}</p>
        <time>{alert.time}</time>
      </div>
    </div>
  );
}
