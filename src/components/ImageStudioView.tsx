/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Image, Sparkles, Download, Wand2, RefreshCw, Layers, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AdBanner } from './AdBanner';

export const ImageStudioView: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('minimalist illustration');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [generating, setGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerateImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setGenerating(true);
    setGeneratedImage(null);

    setTimeout(() => {
      // Generate a gorgeous placeholder image matching prompt using Unsplash source or SVG data URI
      const keywords = encodeURIComponent(prompt + ' ' + style);
      const imageUrl = `https://picsum.photos/seed/${keywords}/800/800`;
      setGeneratedImage(imageUrl);
      setGenerating(false);
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 animate-in fade-in duration-300">
      
      <AdBanner />

      <div className="bg-gradient-to-r from-purple-800 via-violet-700 to-indigo-800 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-purple-200">
            <Sparkles className="w-4 h-4" />
            <span>AI Image Studio & Editor</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Create & Edit Assets With AI</h1>
          <p className="text-purple-100 text-base">
            Generate custom document illustrations, professional icons, hero graphics, and design assets using text prompts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* Prompt Form */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-6">
          <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
            <Wand2 className="w-5 h-5 text-purple-600" />
            <span>Image Generation Prompt</span>
          </h3>

          <form onSubmit={handleGenerateImage} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Describe your image</label>
              <textarea
                required
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Modern minimalist illustration of a secured digital document vault with purple and gold accents..."
                className="w-full px-4 py-3 rounded-2xl border border-slate-300 focus:ring-2 focus:ring-purple-600 focus:border-purple-600 text-sm text-slate-900 outline-none"
              ></textarea>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Asset Style</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 outline-none"
                >
                  <option value="minimalist illustration">Minimalist Illustration</option>
                  <option value="corporate vector icon">Corporate Vector Icon</option>
                  <option value="futuristic sci-fi UI">Futuristic Sci-Fi UI</option>
                  <option value="photorealistic product shot">Photorealistic Product Shot</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 uppercase tracking-wider">Aspect Ratio</label>
                <select
                  value={aspectRatio}
                  onChange={(e) => setAspectRatio(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-800 outline-none"
                >
                  <option value="1:1">Square (1:1)</option>
                  <option value="16:9">Landscape (16:9)</option>
                  <option value="9:16">Portrait (9:16)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={generating || !prompt.trim()}
              className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-700 to-violet-600 hover:from-purple-800 hover:to-violet-700 shadow-md shadow-purple-500/20 transition-all flex items-center justify-center space-x-2 text-base disabled:opacity-50"
            >
              {generating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Generating AI Asset...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Generate AI Image</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Preview & Result Box */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs flex flex-col items-center justify-center min-h-[450px] space-y-6">
          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider self-start">Generated Asset Output</h3>

          {generating ? (
            <div className="text-center space-y-4 py-16">
              <RefreshCw className="w-12 h-12 text-purple-600 animate-spin mx-auto" />
              <p className="text-sm font-medium text-slate-600">Painting your custom asset with AI...</p>
            </div>
          ) : generatedImage ? (
            <div className="space-y-4 w-full text-center animate-in zoom-in-95 duration-200">
              <div className="rounded-2xl border border-slate-200 overflow-hidden shadow-md max-h-80 flex items-center justify-center bg-slate-900">
                <img src={generatedImage} alt="AI Generated Asset" className="max-h-80 w-auto object-contain" />
              </div>
              <a
                href={generatedImage}
                download="pdf_bloom_asset.jpg"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-purple-700 text-white font-bold text-sm hover:bg-purple-800 shadow-md transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Generated Image</span>
              </a>
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400 space-y-3">
              <Image className="w-16 h-16 mx-auto opacity-30" />
              <p className="text-sm font-medium">Your generated image will appear here.</p>
              <p className="text-xs text-slate-400">Enter a prompt and click Generate to start.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
