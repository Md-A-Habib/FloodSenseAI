import React, { useEffect, useRef } from 'react';
// Leaflet map container — wraps all map layers
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';

export default function FloodMap({ center = [23.685, 90.356], zoom = 7 }) {
  const mapRef = useRef(null);
  // TODO: Initialize Leaflet map, attach RiskLayer, WaterExtentLayer, markers
  return <div ref={mapRef} id="flood-map" style={{ width: '100%', height: '100%' }} />;
}
