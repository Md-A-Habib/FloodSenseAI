# 🌊 FloodSense AI

> NASA satellite-based flood risk and emergency guidance system  
> **NASA Space Apps Challenge 2027 — Team Astrova | DIU | Bangladesh**

---

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Frontend Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | UI framework + dev server |
| React Router v6 | Page routing |
| Zustand | Global state |
| Leaflet / React-Leaflet | Interactive flood risk map |
| Recharts | GPM / SMAP / MODIS charts |
| i18next | Bengali / English translations |
| IndexedDB | Offline data cache |
| PWA / Service Worker | Offline capability + installable |

## NASA Data Sources

| Dataset | Measures | Used For |
|---------|----------|---------|
| GPM IMERG | Rainfall rate (mm/hr) | Primary flood trigger |
| SMAP | Soil moisture (%) | Ground saturation level |
| MODIS/Terra | Surface water extent (km²) | Active flood detection |
| Landsat 8/9 | High-res land/water imaging | Historical comparison |

## Key Files

- `src/api/riskEngine.js` — Flood risk score calculator (0–100)
- `src/utils/riskClassifier.js` — Safe / Watch / Warning / Emergency thresholds
- `src/hooks/useOfflineCache.js` — IndexedDB offline caching
- `public/service-worker.js` — PWA offline support
- `public/locales/bn.json` — Bengali translations

## Environment Variables

Copy `.env` and fill in your keys:

```
VITE_NASA_TOKEN=       # NASA Earthdata token
VITE_TWILIO_ACCOUNT_SID=
VITE_TWILIO_AUTH_TOKEN=
```

## Team

Astrova | Daffodil International University | Bangladesh
