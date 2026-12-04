import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express from 'express';
import type { Request, Response } from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  buildSystemInstruction,
  classifyServiceError,
  normalizeMessages,
  normalizeStyle,
} from './src/utils/threadEngine.ts';

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

function getBackendClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function createStreamWithRetry(
  client: GoogleGenAI,
  params: Parameters<GoogleGenAI['models']['generateContentStream']>[0],
  maxAttempts = 2
) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await client.models.generateContentStream(params);
    } catch (err) {
      lastError = err;
      const classified = classifyServiceError(err);
      if (!classified.retryable || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * attempt));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  app.use('/api', (req: Request, res: Response, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/threads/reply', async (req: Request, res: Response) => {
    const client = getBackendClient();
    if (!client) {
      res.status(503).json({
        error: 'Service key is not configured. Add the server key in Settings > Secrets.',
      });
      return;
    }

    const body = (req.body || {}) as {
      messages?: unknown;
      style?: unknown;
      noteContext?: { title?: unknown; body?: unknown } | null;
    };

    const messages = normalizeMessages(body.messages);
    if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
      res.status(400).json({ error: 'Please enter a note or attach an image.' });
      return;
    }

    const style = normalizeStyle(body.style);
    const systemInstruction = buildSystemInstruction(style, body.noteContext);
    const contents = messages.map((turn) => {
      const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
      if (turn.image) {
        parts.push({
          inlineData: {
            mimeType: turn.image.mimeType,
            data: turn.image.data,
          },
        });
      }
      if (turn.text) {
        parts.push({ text: turn.text });
      } else if (turn.image) {
        parts.push({ text: 'Please describe and analyze this image.' });
      }
      return {
        role: turn.role,
        parts,
      };
    });

    const config: Record<string, unknown> = {
      systemInstruction,
    };
    if (style !== 'detailed') {
      config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
    }

    let sseStarted = false;
    let clientClosed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        clientClosed = true;
      }
    });

    try {
      const stream = await createStreamWithRetry(client, {
        model: MODEL_NAME,
        contents,
        config,
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.flushHeaders?.();
      sseStarted = true;

      for await (const chunk of stream) {
        if (clientClosed) break;
        const chunkText = chunk.text;
        if (chunkText) {
          res.write(`data: ${JSON.stringify({ chunk: chunkText })}\n\n`);
        }
      }

      if (!clientClosed) {
        res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
        res.end();
      }
    } catch (err) {
      if (clientClosed) return;
      const classified = classifyServiceError(err);
      if (sseStarted) {
        res.write(`data: ${JSON.stringify({ error: classified.message })}\n\n`);
        res.end();
      } else {
        res.status(classified.status).json({ error: classified.message });
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  const server = http.createServer(app);
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
