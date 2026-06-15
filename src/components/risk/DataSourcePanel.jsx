import React from 'react';
// Shows raw values from GPM (rainfall), SMAP (soil moisture), MODIS (water extent)
export default function DataSourcePanel({ gpm, smap, modis }) {
  return (
    <div className="data-source-panel">
      <div className="source-item"><span>🛰 GPM Rainfall</span><strong>{gpm ?? '--'} mm/hr</strong></div>
      <div className="source-item"><span>🌱 SMAP Soil Moisture</span><strong>{smap ?? '--'} %</strong></div>
      <div className="source-item"><span>💧 MODIS Water Extent</span><strong>{modis ?? '--'} km²</strong></div>
    </div>
  );
}
