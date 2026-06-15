import { useState, useEffect } from 'react';

// Fetches 72-hour flood risk forecast for a district
export function useForecast(district) {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    if (!district) return;
    // TODO: call forecast API endpoint
    // Placeholder: generate mock 72h data
    const mock = Array.from({ length: 72 }, (_, i) => ({
      hour:  `${i + 1}h`,
      score: Math.round(20 + Math.random() * 60),
    }));
    setForecast(mock);
    setLoading(false);
  }, [district]);

  return { forecast, loading };
}
