// Evacuation routes and safe zone data
export async function getSafeZones(district) {
  // TODO: Fetch from backend or static GeoJSON file per district
  return [
    { id: 1, name: 'Local School Shelter', distance: 1.2, direction: 'North', capacity: 500 },
    { id: 2, name: 'District Relief Camp',  distance: 3.5, direction: 'East',  capacity: 2000 },
  ];
}

export async function getEvacuationRoute(fromCoords, toZoneId) {
  // TODO: Use OpenRouteService or similar for routing
  return { distanceKm: 3.5, estimatedMinutes: 45, waypoints: [] };
}
