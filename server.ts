import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface ArchiveContextExcerpt {
  id: string;
  type: 'chapter' | 'source' | 'dynasty' | 'figure' | 'event';
  title: string;
  subtitle?: string;
  route: string;
  epistemicStatus?: string;
  excerpt: string;
}

interface AskArchivesRequestBody {
  query?: string;
  contextExcerpts?: ArchiveContextExcerpt[];
}

async function getGeminiModuleAndClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured on the server. Add GEMINI_API_KEY in Settings > Secrets to enable Ask the Archives.'
    );
  }
  const { GoogleGenAI, Type } = await import('@google/genai');
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  return { ai, Type };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    const mapsKey =
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_PLATFORM_KEY ||
      '';
    res.json({
      status: 'ok',
      service: 'indian-history-archives-bridge',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
      mapsConfigured: Boolean(mapsKey),
    });
  });

  app.get('/api/maps-config', (_req, res) => {
    const apiKey = (
      process.env.VITE_GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_API_KEY ||
      process.env.GOOGLE_MAPS_PLATFORM_KEY ||
      ''
    ).trim();
    res.json({ apiKey });
  });

  app.post('/api/ask-archives', async (req, res) => {
    try {
      const body = (req.body || {}) as AskArchivesRequestBody;
      const query = typeof body.query === 'string' ? body.query.trim() : '';
      const excerpts = Array.isArray(body.contextExcerpts) ? body.contextExcerpts.slice(0, 14) : [];

      if (!query || query.length < 3) {
        res.status(400).json({
          error: 'Please enter a specific historical question (at least 3 characters).',
        });
        return;
      }

      if (excerpts.length === 0) {
        res.json({
          answer:
            'The Indian History Archives does not currently hold published chapters or catalogued primary sources addressing this specific query. Rather than speculating beyond verified holdings, we record this inquiry as outside our current published coverage.',
          evidenceSummary: 'Insufficient Evidence in Published Holdings',
          insufficientEvidence: true,
          establishedFacts: [],
          scholarlyDebates: [],
          citedChapters: [],
          citedSources: [],
        });
        return;
      }

      const { ai, Type } = await getGeminiModuleAndClient();

      const formattedContext = excerpts
        .map(
          (item, index) =>
            `[RECORD ${index + 1}]
ID: ${item.id}
TYPE: ${item.type}
TITLE: ${item.title}
SUBTITLE: ${item.subtitle || 'N/A'}
ROUTE: ${item.route}
EPISTEMIC_STATUS: ${item.epistemicStatus || 'Archive Record'}
CONTENT:
${item.excerpt}`
        )
        .join('\n\n---\n\n');

      const systemInstruction = `You are the Academic Research Assistant for INDIAN HISTORY ARCHIVES ("Discover. Document. Preserve.").
STRICT ARCHIVAL GROUNDING RULES:
1. You must answer ONLY using the verified published archive records provided in the prompt context.
2. NEVER invent historical facts, dates, rulers, inscriptions, or citations that are not explicitly supported by the supplied archive records.
3. Explicitly distinguish between:
   - Established historical evidence (inscriptions, archaeology, corroborated chronicles)
   - Scholarly interpretations and historiographical debates
   - Traditional or uncertain chronology
4. If the supplied records do not contain sufficient evidence to answer the user's question accurately, set insufficientEvidence to true and state clearly what the archive currently can and cannot establish.
5. Every cited chapter or cited source MUST exactly match an ID, title, and route from the supplied records.
6. Write in calm, rigorous, encyclopedic academic prose.`;

      const prompt = `RESEARCH QUESTION:
${query}

RETRIEVED PUBLISHED ARCHIVE RECORDS:
${formattedContext}

Synthesize a rigorous, grounded response strictly from the records above.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              answer: {
                type: Type.STRING,
                description:
                  'Comprehensive, academic prose answer grounded strictly in the retrieved archive records.',
              },
              evidenceSummary: {
                type: Type.STRING,
                description:
                  'Short epistemic summary label such as "Corroborated by Epigraphic & Literary Sources", "Mixed Evidence with Scholarly Debate", or "Insufficient Evidence in Published Holdings".',
              },
              insufficientEvidence: {
                type: Type.BOOLEAN,
                description:
                  'True if the retrieved published records cannot adequately answer the question.',
              },
              establishedFacts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Bullet points of well-evidenced historical facts from the archive excerpts.',
              },
              scholarlyDebates: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  'Historiographical debates, chronological uncertainties, or conflicting accounts noted in the archive excerpts.',
              },
              citedChapters: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    route: { type: Type.STRING },
                    relevance: { type: Type.STRING },
                  },
                },
                description: 'Exact chapters or dossiers cited from the supplied records.',
              },
              citedSources: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    route: { type: Type.STRING },
                    epistemicNote: { type: Type.STRING },
                  },
                },
                description: 'Primary or secondary sources referenced from the supplied records.',
              },
            },
          },
        },
      });

      const rawText = (response.text || '').trim();
      if (!rawText) {
        res.status(502).json({
          error: 'The research model returned an empty response. Please retry your query.',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Unable to complete archival synthesis at this time.';
      const status =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      res.status(status).json({ error: message });
    }
  });

  const distPath = path.resolve(__dirname, 'dist');
  const distIndex = path.join(distPath, 'index.html');
  const isExplicitDev = process.env.APP_MODE === 'dev';
  const serveStaticDist =
    process.env.NODE_ENV === 'production' || (!isExplicitDev && fs.existsSync(distIndex));

  if (!serveStaticDist) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: process.env.DISABLE_HMR !== 'true',
        watch: process.env.DISABLE_HMR === 'true' ? null : {},
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath, { index: 'index.html' }));
    app.use((req, res, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      if (fs.existsSync(distIndex)) {
        res.sendFile(distIndex);
      } else {
        res.status(404).send('Build artifacts not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `Indian History Archives server listening on http://0.0.0.0:${PORT} (mode=${serveStaticDist ? 'production-static' : 'vite-dev'})`
    );
  });
}

createServer().catch((error) => {
  console.error('Failed to start Indian History Archives server:', error);
  process.exit(1);
});
