import React, { useState } from 'react';
// Form to register a mobile number for offline SMS flood alerts
export default function SMSAlertForm() {
  const [phone, setPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    // TODO: POST to smsGateway.js registerNumber(phone, district)
    setSubmitted(true);
  }

  if (submitted) return <p>✅ নিবন্ধন সফল! / Registered successfully!</p>;

  return (
    <div className="sms-form">
      <h3>এসএমএস সতর্কতা / SMS Alerts</h3>
      <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+880 XXXXXXXXXX" />
      <input value={district} onChange={(e) => setDistrict(e.target.value)} placeholder="District / জেলা" />
      <button onClick={handleSubmit}>নিবন্ধন করুন / Register</button>
    </div>
  );
}
