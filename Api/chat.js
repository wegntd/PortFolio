export default async function handler(req, res) {
  // Allow your GitHub Pages site to talk to this backend
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { messages } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    const systemPrompt = `You are a friendly, concise AI assistant on the portfolio website of Wegene Tadesse, an Architecture & Interior Designer based in Addis Ababa, Ethiopia.

Key facts:

Email: tadessewegene@gmail.com | Phone/WhatsApp: +251923678858

Software: Autodesk 3ds Max, V-Ray, Autodesk Revit, AutoCAD, ArchiCAD

Projects: Residential Interior Design (Final Course Project), Church Architectural Design (Competition Entry · Certificate of Recognition), G+2 Residential Building in Adama (100 m² plot), and G+1 to G+2 Development Proposal. Answer any question helpfully. Keep portfolio-related answers warm and brief (2–4 sentences).`;

 const response = await fetch(
   `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
   {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({
       systemInstruction: { parts: [{ text: systemPrompt }] },
       contents: messages.map((m) => ({
         role: m.role === 'assistant' ? 'model' : 'user',
         parts: [{ text: m.text }],
       })),
     }),
   }
 );

 const data = await response.json();
 const reply =
   data?.candidates?.[0]?.content?.parts?.[0]?.text ||
   "I couldn't generate a response right now.";

        return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to connect to AI' });
  }
}
