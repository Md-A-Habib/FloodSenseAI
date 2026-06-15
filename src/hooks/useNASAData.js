import { useState, useEffect } from 'react';
import { fetchGPM }   from '../api/gpm.js';
import { fetchSMAP }  from '../api/smap.js';
import { fetchMODIS } from '../api/modis.js';

// Returns raw GPM, SMAP, and MODIS values for a given location
export function useNASAData(lat, lng) {
  const [data, setData]       = useState({ gpm: null, smap: null, modis: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (lat == null || lng == null) return;
    Promise.all([fetchGPM(lat, lng), fetchSMAP(lat, lng), fetchMODIS(lat, lng)])
      .then(([gpm, smap, modis]) => setData({ gpm, smap, modis }))
      .finally(() => setLoading(false));
  }, [lat, lng]);

  return { data, loading };
}
