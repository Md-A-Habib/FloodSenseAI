// Converts a 0–100 flood risk score into a severity level
// Thresholds based on Bangladesh flood management guidelines
export function classifyRisk(score) {
  if (score < 25)  return 'safe';
  if (score < 50)  return 'watch';
  if (score < 75)  return 'warning';
  return 'emergency';
}

export const RISK_LEVELS = {
  safe:      { color: '#16a34a', label_en: 'Safe',      label_bn: 'নিরাপদ' },
  watch:     { color: '#ca8a04', label_en: 'Watch',     label_bn: 'সতর্ক' },
  warning:   { color: '#ea580c', label_en: 'Warning',   label_bn: 'সতর্কতা' },
  emergency: { color: '#dc2626', label_en: 'Emergency', label_bn: 'জরুরি অবস্থা' },
};
