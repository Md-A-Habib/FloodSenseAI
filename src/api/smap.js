// SMAP — Soil Moisture Active Passive
// Docs: https://smap.jpl.nasa.gov/data/
import { nasaRequest } from './nasa.js';

export async function fetchSMAP(lat, lng) {
  // TODO: Query NSIDC SMAP API for soil moisture at (lat, lng)
  // Returns: soil moisture as percentage (0–100)
  return { soilMoisturePct: 0, saturation: false, timestamp: new Date().toISOString() };
}
