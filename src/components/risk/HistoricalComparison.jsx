import React from 'react';
// Compares current conditions to historical flood events (e.g. 2017, 2020 floods)
export default function HistoricalComparison({ current, historical = [] }) {
  return (
    <div className="historical-comparison">
      <h3>ঐতিহাসিক তুলনা / Historical Comparison</h3>
      {historical.map((event) => (
        <div key={event.year} className="history-row">
          <span>{event.year}</span>
          <span>{event.score} / 100</span>
          <span>{event.outcome}</span>
        </div>
      ))}
    </div>
  );
}
