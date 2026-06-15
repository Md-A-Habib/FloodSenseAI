import React, { useState, useEffect } from 'react';
// Yellow notice bar shown when the device has no internet connection
export default function OfflineBanner() {
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    const on  = () => setOffline(false);
    const off = () => setOffline(true);
    window.addEventListener('online',  on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  if (!offline) return null;
  return (
    <div className="offline-banner" role="status">
      📵 অফলাইন মোড — ক্যাশ করা ডেটা দেখানো হচ্ছে / Offline — showing cached data
    </div>
  );
}
