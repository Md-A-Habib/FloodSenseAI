// Application-wide constants

export const RISK_THRESHOLDS = { safe: 25, watch: 50, warning: 75 };

export const NASA_WEIGHTS = { gpm: 0.40, smap: 0.35, modis: 0.25 };

export const FORECAST_HOURS = 72;

export const SMS_POLLING_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes

export const BANGLADESH_BOUNDS = {
  north: 26.634, south: 20.738, east: 92.673, west: 88.008,
};

export const DEFAULT_MAP_CENTER = { lat: 23.685, lng: 90.356 };
export const DEFAULT_MAP_ZOOM   = 7;
