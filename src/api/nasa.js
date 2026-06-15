// Base NASA Earthdata API connector
// Register at: https://urs.earthdata.nasa.gov/
const EARTHDATA_BASE = 'https://cmr.earthdata.nasa.gov';

export async function nasaRequest(endpoint, params = {}) {
  const url = new URL(endpoint, EARTHDATA_BASE);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${import.meta.env.VITE_NASA_TOKEN}` },
  });
  if (!res.ok) throw new Error(`NASA API error: ${res.status}`);
  return res.json();
}
