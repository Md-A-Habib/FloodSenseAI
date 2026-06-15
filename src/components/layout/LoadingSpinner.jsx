import React from 'react';
// Shown while NASA satellite data is being fetched
export default function LoadingSpinner({ message = 'স্যাটেলাইট ডেটা লোড হচ্ছে...' }) {
  return (
    <div className="loading-spinner" role="status" aria-live="polite">
      <div className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
