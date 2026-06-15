import { classifyRisk } from '../utils/riskClassifier.js';

// Combines GPM + SMAP + MODIS values into a unified 0–100 Flood Risk Score
// Weights: rainfall 40%, soil moisture 35%, water extent 25%
export function computeRiskScore({ gpm, smap, modis }) {
  const rainfallScore    = Math.min((gpm.rainfallMmHr   / 50)   * 100, 100);
  const soilScore        = Math.min((smap.soilMoisturePct / 100) * 100, 100);
  const waterExtentScore = Math.min((modis.waterExtentKm2 / 500) * 100, 100);

  const score = Math.round(
    rainfallScore    * 0.40 +
    soilScore        * 0.35 +
    waterExtentScore * 0.25
  );

  return { score, level: classifyRisk(score) };
}
