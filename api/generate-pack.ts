// Vercel Serverless Function: /api/generate-pack
// Generates themed party packs via Gemini without exposing GEMINI_API_KEY to the browser.

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(204).end();
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const theme = String(body.theme || '').trim().slice(0, 120);
    if (!theme) {
      return res.status(400).json({ error: 'Missing theme' });
    }

    const prompt = `Generate 16 fun, creative party-game words or short phrases in Georgian (or matching the prompt language) for the theme: "${theme}". Return ONLY a valid JSON array of 16 strings, no markdown or extra text.`;
    const upstream = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      }
    );

    if (!upstream.ok) {
      return res.status(204).end();
    }

    const data = await upstream.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const jsonMatch = String(rawText).match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      return res.status(204).end();
    }

    const parsed = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(parsed) || parsed.length < 4) {
      return res.status(204).end();
    }

    return res.status(200).json({
      title: `AI: ${theme} ✨`,
      words: parsed.map((item: unknown) => String(item).trim()).filter(Boolean).slice(0, 16)
    });
  } catch {
    return res.status(204).end();
  }
}
