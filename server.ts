import 'dotenv/config';
import express from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '10mb' }));

// Initialize GoogleGenAI client on the server
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// API endpoint for AI social media marketing package generation
app.post('/api/ai-social', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Missing prompt in request body' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    res.json({ text: response.text || '' });
  } catch (error: any) {
    console.error('Server Gemini API error:', error);
    res.status(500).json({ error: error.message || 'Internal server error during AI generation' });
  }
});

// API endpoint for isolated botanical floral illustration generation
app.post('/api/generate-floral-art', async (req, res) => {
  try {
    const { subject, style } = req.body as { subject?: string; style?: string };
    if (!subject || !subject.trim()) {
      return res.status(400).json({ error: 'Missing floral subject description.' });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Upload a PNG artwork or choose from the 26 curated studio pieces.',
      });
    }

    const styleHints: Record<string, string> = {
      watercolor: 'translucent layered watercolor botanical painting, delicate petal washes, fine sable brush detail',
      gouache: 'rich matte impasto gouache floral painting, velvety opaque pigments, painterly brushstrokes',
      hand_painted: 'fine hand-painted botanical atelier study, luminous highlights and subtle organic veining',
      editorial_luxury: 'high-fashion luxury botanical ink and wash illustration, sculptural petals',
      engraving: '19th-century vintage copperplate botanical engraving with delicate muted terracotta and crimson ink tint',
      papercut: 'layered dimensional relief paper-cut floral sculpture with crisp soft shadows',
      sculptural: 'contemporary sculptural floral composition with architectural form',
      mixed_media: 'expressive mixed-media floral painting with delicate charcoal contour accents',
    };

    const prompt = [
      `Isolated botanical floral artwork of: ${subject.trim()}.`,
      `Art style: ${styleHints[style || 'watercolor'] || styleHints.watercolor}.`,
      'Composition: single large standalone floral arrangement or stem centered with generous breathing room.',
      'Background: strictly pure solid #FFFFFF seamless studio white background with zero frame, zero border, zero vignette, and zero text.',
    ].join(' ');

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite-image',
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: {
          aspectRatio: '3:4',
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
      if (part.inlineData?.data) {
        const mime = part.inlineData.mimeType ?? 'image/png';
        return res.json({ imageDataUrl: `data:${mime};base64,${part.inlineData.data}` });
      }
    }

    return res.status(502).json({ error: 'Image model returned no image bytes.' });
  } catch (error: any) {
    console.error('Server Floral Art API error:', error);
    const status = Number(error?.status) || 500;
    return res.status(status).json({
      error:
        error?.message ||
        'Image generation unavailable on current API key tier. Choose any of the 26 studio floral artworks or upload a PNG.',
    });
  }
});

// Setup Vite middleware in dev or static serving in production
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';
  const port = process.env.PORT || 3000;

  // Serve static assets directly from public/
  app.use(express.static(path.resolve(__dirname, 'public')));
  app.use('/assets', express.static(path.resolve(__dirname, 'public/assets')));

  if (isProduction) {
    const distPath = __dirname.endsWith(`${path.sep}dist`)
      ? __dirname
      : path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(Number(port), '0.0.0.0', () => {
    console.log(`Full-stack server running at http://localhost:${port}`);
  });
}

startServer();
