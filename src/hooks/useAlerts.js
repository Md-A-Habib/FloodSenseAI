import { useState, useEffect } from 'react';

// Polls for active flood alerts every 5 minutes
export function useAlerts() {
  const [alerts, setAlerts]           = useState([]);
  const [activeAlert, setActiveAlert] = useState(null);

  useEffect(() => {
    function poll() {
      // TODO: fetch('/api/alerts').then(...)
      // Placeholder: no active alert
      setAlerts([]);
      setActiveAlert(null);
    }
    poll();
    const id = setInterval(poll, 5 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  return { alerts, activeAlert };
}
