import { saveToCache, loadFromCache } from '../utils/offlineStorage.js';

// Wraps an async fetch with automatic IndexedDB caching for offline use
export async function useOfflineCache(key, fetchFn) {
  try {
    const data = await fetchFn();
    await saveToCache(key, data);
    return data;
  } catch {
    const cached = await loadFromCache(key);
    if (cached) return cached;
    throw new Error('No data available offline for key: ' + key);
  }
}
