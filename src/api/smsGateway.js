// SMS alert dispatch via Twilio or local Bangladeshi SMS gateway
// Docs: https://www.twilio.com/docs/sms

export async function sendSMSAlert({ phone, message, lang = 'bn' }) {
  // TODO: POST to your backend /api/sms/send which calls Twilio
  const res = await fetch('/api/sms/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, message, lang }),
  });
  return res.json();
}

export async function registerNumber(phone, district) {
  const res = await fetch('/api/sms/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phone, district }),
  });
  return res.json();
}
