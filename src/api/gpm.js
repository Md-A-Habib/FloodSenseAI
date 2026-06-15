// GPM IMERG — Global Precipitation Measurement
// Docs: https://gpm.nasa.gov/data/imerg
import { nasaRequest } from './nasa.js';

export async function fetchGPM(lat, lng) {
  // TODO: Query NASA Giovanni or GESDISC IMERG API for rainfall at (lat, lng)
  // Returns: rainfall rate in mm/hr
  return { rainfallMmHr: 0, timestamp: new Date().toISOString() };
}
