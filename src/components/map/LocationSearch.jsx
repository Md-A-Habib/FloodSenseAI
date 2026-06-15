import React, { useState } from 'react';
// Search bar on the map to find districts or coordinates
export default function LocationSearch({ onSelect }) {
  const [query, setQuery] = useState('');
  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="জেলা খুঁজুন / Search district..."
      className="location-search"
    />
  );
}
