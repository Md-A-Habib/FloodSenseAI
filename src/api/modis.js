// MODIS/Terra — Surface reflectance and water extent
// Docs: https://lpdaac.usgs.gov/products/mod09gqv006/
import { nasaRequest } from './nasa.js';

export async function fetchMODIS(lat, lng) {
  // TODO: Query MODIS water mask product for surface water at (lat, lng)
  // Returns: water extent in km²
  return { waterExtentKm2: 0, changeFromBaseline: 0, timestamp: new Date().toISOString() };
}
