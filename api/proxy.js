export default async function handler(req, res) {
  // Allow CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Forward request to n8n
  const response = await fetch('https://rpfintelligencesystem.app.n8n.cloud/webhook/rfp-upload', {
    method: 'POST',
    headers: req.headers,
    body: req.body
  });

  const data = await response.text();

  return res.status(response.status).send(data);
}
