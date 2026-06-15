import React from 'react';
import { useAlerts } from '../../hooks/useAlerts.js';
// Full-width red banner shown at top of screen during active emergency
export default function AlertBanner() {
  const { activeAlert } = useAlerts();
  if (!activeAlert) return null;
  return (
    <div className="alert-banner alert-emergency" role="alert" aria-live="assertive">
      🚨 {activeAlert.message}
    </div>
  );
}
