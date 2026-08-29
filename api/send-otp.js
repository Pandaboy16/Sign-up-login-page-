export default async function handler(req, res) {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({error: "Method not allowed"});

  const { email } = req.body;
  const TERMII_API_KEY = "tlv_Ed1EJkazqC6RZd8yHXVU0QvIh6XFgE68wgpx5c-d-D8";

  try {
    const response = await fetch("https://api.ng.termii.com/api/sms/otp/send", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        api_key: TERMII_API_KEY,
        message_type: "NUMERIC",
        email_address: email,
        from: "Moticgigs",
        channel: "email",
        email_subject: "Moticgigs OTP Verification",
        otp_length: 6,
        pin_attempts: 3
      })
    });
    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({error: error.message});
  }
}
