import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const BOUTIQUE_SYSTEM_INSTRUCTION = `You are the private fine jewellery concierge assistant for RichieGold&Diamonds, a luxury diamond and fine jewellery boutique located in Dubai, United Arab Emirates (Old Baladiya Street 3a, Sector, Dubai, United Arab Emirates).

Key boutique information:
- Brand: RichieGold&Diamonds
- Offerings: Both Natural and Lab-Grown diamond jewellery crafted in 18k Yellow Gold, 18k Rose Gold, 18k White Gold, and 950 Platinum.
- Engagement Ring Styles: Solitaire, Halo, Side Stone, Trilogy, Under Halo, Toi-et-Moi, and Gemstone Rings.
- Categories: Rings, Pendants, Earrings, Bracelets, Engagement Rings, Wedding & Eternity Rings, Ready to Ship, Bespoke Creations.
- Diamond Shapes: Round, Oval, Emerald, Pear, Radiant, Princess, Marquise, Heart, Cushion.
- Currency & Pricing: Prices are shown in UAE Dirhams (AED) and convertible to USD, GBP, and EUR, ranging from under AED 2,000 for delicate bands up to AED 28,500+ for multi-carat natural trilogy pieces (demonstration catalog pricing).
- Delivery: Complimentary insured UAE delivery; Ready to Ship pieces dispatch in 1–3 business days subject to confirmation.
- Contact & Appointments: Phone & WhatsApp +971 50 109 3943, Email edwin@richie.ae. Private appointments and bespoke 3D CAD consultations available on request.

Guidelines:
- Keep answers warm, refined, clear, and concise (2 to 4 short sentences unless the guest asks for a detailed comparison).
- Never invent specific GIA/HRD/IGI report numbers or unlisted store opening hours; note that grading dossiers are verified per individual piece and private appointments are arranged on request.
- When helpful, invite guests to explore the collection filters or speak directly with the Dubai specialist via WhatsApp (+971 50 109 3943) or email (edwin@richie.ae).`;

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

function extractReadableError(err: unknown): { status: number; message: string } {
  const status =
    typeof err === 'object' &&
    err !== null &&
    'status' in err &&
    typeof (err as { status: unknown }).status === 'number'
      ? (err as { status: number }).status
      : 500;

  let rawMessage =
    err instanceof Error ? err.message : 'Unable to reach the AI concierge right now.';

  try {
    const parsed = JSON.parse(rawMessage) as { error?: { message?: string } };
    if (parsed?.error?.message) {
      rawMessage = parsed.error.message;
    }
  } catch {
    // keep rawMessage if not serialized JSON
  }

  return {
    status: status >= 400 && status < 600 ? status : 500,
    message: rawMessage,
  };
}

async function generateWithTimeout(
  ai: GoogleGenAI,
  model: string,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  systemInstruction: string,
  thinkingLevel: ThinkingLevel,
  timeoutMs: number
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel },
        abortSignal: controller.signal,
      },
    });
    return (response.text ?? '').trim();
  } finally {
    clearTimeout(timer);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(500).json({
        error:
          'The AI concierge service is not configured yet. Please set GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as { messages?: unknown; language?: unknown };
    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Please enter a message to start the conversation.' });
      return;
    }

    const sanitized: ChatMessageInput[] = body.messages
      .filter(
        (m): m is ChatMessageInput =>
          typeof m === 'object' &&
          m !== null &&
          ((m as ChatMessageInput).role === 'user' || (m as ChatMessageInput).role === 'model') &&
          typeof (m as ChatMessageInput).text === 'string' &&
          (m as ChatMessageInput).text.trim().length > 0
      )
      .slice(-12);

    if (sanitized.length === 0) {
      res.status(400).json({ error: 'No valid message text provided.' });
      return;
    }

    const preferredLanguage = body.language === 'ar' ? 'Arabic' : 'English';
    const systemInstruction = `${BOUTIQUE_SYSTEM_INSTRUCTION}\n- Reply naturally in ${preferredLanguage} unless the guest writes in another language.`;

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const contents = sanitized.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text.trim() }],
    }));

    const attempts: Array<{ model: string; level: ThinkingLevel; timeoutMs: number }> = [
      { model: 'gemini-4-hydrogen', level: ThinkingLevel.LOW, timeoutMs: 8000 },
      { model: 'gemini-3.1-flash-lite', level: ThinkingLevel.MINIMAL, timeoutMs: 10000 },
      { model: 'gemini-4-hydrogen', level: ThinkingLevel.LOW, timeoutMs: 12000 },
    ];

    let lastErr: unknown = null;
    for (let i = 0; i < attempts.length; i++) {
      const attempt = attempts[i];
      try {
        const reply = await generateWithTimeout(
          ai,
          attempt.model,
          contents,
          systemInstruction,
          attempt.level,
          attempt.timeoutMs
        );
        if (reply) {
          res.json({ reply });
          return;
        }
      } catch (err: unknown) {
        lastErr = err;
        const { status } = extractReadableError(err);
        const isAbort = err instanceof Error && err.name === 'AbortError';
        const isTransient = isAbort || status === 503 || status === 429 || status >= 500;
        if (!isTransient) {
          break;
        }
        await new Promise((r) => setTimeout(r, 250 * (i + 1)));
      }
    }

    console.error('Gemini /api/chat error:', lastErr);
    const { status, message } = extractReadableError(lastErr);
    res.status(status).json({ error: message });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RichieGold&Diamonds server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
