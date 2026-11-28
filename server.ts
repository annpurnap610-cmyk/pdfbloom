/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));

  // Health check
  app.get('/api/health', (req, res) => {
    const hasKey = !!process.env.GEMINI_API_KEY;
    res.json({ status: 'ok', aiConfigured: hasKey });
  });

  // AI Document Endpoint with dynamic API key support
  app.post('/api/ai/process', async (req, res) => {
    try {
      const { action, text, prompt, targetLanguage, apiKey: reqApiKey } = req.body;
      const effectiveApiKey = reqApiKey || process.env.GEMINI_API_KEY;

      if (!effectiveApiKey) {
        return res.status(400).json({ 
          error: 'Gemini API key not configured. Please provide your API key in the AI Studio settings or configure GEMINI_API_KEY.' 
        });
      }

      if (!text && !prompt) {
        return res.status(400).json({ error: 'Document text or prompt is required.' });
      }

      const ai = new GoogleGenAI({ apiKey: effectiveApiKey });

      let systemInstruction = 'You are PDF Bloom AI, an expert document intelligence and research assistant. Provide accurate, professional, structured, and clear outputs.';
      let userMessage = '';

      switch (action) {
        case 'summarize':
          userMessage = `Please provide a comprehensive, structured executive summary of the following document text, including key takeaways and core insights:\n\n${text}`;
          break;
        case 'keypoints':
          userMessage = `Extract the most important key points, findings, and bullet takeaways from this document text:\n\n${text}`;
          break;
        case 'explain':
          userMessage = `Explain the core concepts and chapters of this document in clear, easy-to-understand terms with structured headings:\n\n${text}`;
          break;
        case 'quiz':
          userMessage = `Generate 5 multiple-choice questions (MCQs) with options (A, B, C, D) and correct answers based on this document:\n\n${text}`;
          break;
        case 'translate':
          userMessage = `Translate the following document text into ${targetLanguage || 'Spanish'}:\n\n${text}`;
          break;
        case 'grammar':
          userMessage = `Review and improve the grammar, clarity, and professional tone of this document text:\n\n${text}`;
          break;
        case 'chat':
        case 'ask':
        default:
          userMessage = `Based on the document context below, answer the user's question accurately and thoroughly.\n\nDocument Context:\n${text}\n\nUser Question: ${prompt || 'What are the main highlights of this document?'}`;
          break;
      }

      // Try gemini-3.8-flash, fallback to gemini-2.5-flash if needed
      let responseText = '';
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: userMessage,
          config: {
            systemInstruction,
            temperature: 0.3,
          }
        });
        responseText = response.text || '';
      } catch (primaryErr) {
        console.warn('Primary model failed, trying fallback model...', primaryErr);
        const fallbackResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: userMessage,
          config: {
            systemInstruction,
            temperature: 0.3,
          }
        });
        responseText = fallbackResponse.text || '';
      }

      res.json({ result: responseText });
    } catch (error: any) {
      console.error('AI Processing Error:', error);
      res.status(500).json({ error: error.message || 'Failed to process document with AI.' });
    }
  });

  // Contact form endpoint targeting janarohan820@gmail.com
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, message } = req.body;
      console.log(`[CONTACT RECEIVED] Target: janarohan820@gmail.com | From: ${name} (${email}) | Message: ${message}`);
      res.json({ success: true, targetEmail: 'janarohan820@gmail.com' });
    } catch (err: any) {
      res.status(500).json({ error: err.message || 'Failed to send message.' });
    }
  });

  // Sitemap and Robots routes
  app.get('/sitemap.xml', (req, res) => {
    res.setHeader('Content-Type', 'application/xml');
    res.sendFile(path.resolve(__dirname, 'public/sitemap.xml'));
  });

  app.get('/robots.txt', (req, res) => {
    res.setHeader('Content-Type', 'text/plain');
    res.sendFile(path.resolve(__dirname, 'public/robots.txt'));
  });

  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
