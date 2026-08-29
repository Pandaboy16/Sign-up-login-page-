export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({error: "Method not allowed"});

  const { pinId, pin } = req.body;
  const TERMII_API_KEY = "tlv_Ed1EJkazqC6RZd8yHXVU0QvIh6XFgE68wgpx5c-d-D8";

  try {
    const response = await fetch("https://api.ng.termii.com/api/sms/otp/verify", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        api_key: TERMII_API_KEY,
        pin_id: pinId,
        pin: pin
      })
    });
    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({error: error.message});
  }
}
