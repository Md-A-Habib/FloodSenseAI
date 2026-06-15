// Formats dates in Bengali locale for display in alerts and forecasts
export function formatDate(date, lang = 'bn') {
  const locale = lang === 'bn' ? 'bn-BD' : 'en-BD';
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(date));
}

export function formatRelativeTime(date, lang = 'bn') {
  const diff = Date.now() - new Date(date).getTime();
  const hours = Math.round(diff / 3600000);
  if (lang === 'bn') return `${hours} ঘণ্টা আগে`;
  return `${hours}h ago`;
}
