import { useState, useEffect } from 'react';
import { computeRiskScore } from '../api/riskEngine.js';
import { fetchGPM }  from '../api/gpm.js';
import { fetchSMAP } from '../api/smap.js';
import { fetchMODIS } from '../api/modis.js';

// Fetches all three NASA datasets and returns a unified flood risk score + level
export function useFloodRisk(lat, lng) {
  const [score, setScore]   = useState(null);
  const [level, setLevel]   = useState('safe');
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    if (lat == null || lng == null) return;
    setLoading(true);
    Promise.all([fetchGPM(lat, lng), fetchSMAP(lat, lng), fetchMODIS(lat, lng)])
      .then(([gpm, smap, modis]) => {
        const { score: s, level: l } = computeRiskScore({ gpm, smap, modis });
        setScore(s);
        setLevel(l);
      })
      .catch(setError)
      .finally(() => setLoading(false));
  }, [lat, lng]);

  return { score, level, loading, error };
}
