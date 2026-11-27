/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, Sparkles, Shield, ArrowRight } from 'lucide-react';

interface PricingProps {
  onOpenAuth: (mode: 'signup') => void;
}

export const PricingModal: React.FC<PricingProps> = ({ onOpenAuth }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>100% Free Access</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          All PDF Tools Are 100% Free, Forever
        </h1>
        <p className="text-lg text-slate-600">
          No subscriptions, no hidden fees, and no credit card required. Enjoy unlimited conversions and AI tools.
        </p>
      </div>

      {/* Single Free Card */}
      <div className="max-w-xl mx-auto bg-gradient-to-b from-purple-900 to-indigo-900 text-white rounded-3xl border border-purple-800 p-8 sm:p-12 shadow-2xl relative space-y-8">
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider shadow-md">
          All-Time Free
        </div>

        <div className="text-center space-y-3 pt-2">
          <h3 className="text-2xl font-bold">PDF Bloom Unlimited Workspace</h3>
          <p className="text-purple-200 text-sm">Full access to every PDF tool, converter, OCR, and Gemini AI assistant.</p>
          <div className="flex items-center justify-center space-x-2 pt-2">
            <span className="text-5xl font-extrabold">$0</span>
            <span className="text-purple-300 text-base">/ forever free</span>
          </div>
        </div>

        <ul className="space-y-4 pt-6 border-t border-purple-800 text-sm text-purple-100">
          <li className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Unlimited PDF conversions and tool usage</span>
          </li>
          <li className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Full Gemini AI Document Suite & Chat</span>
          </li>
          <li className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Advanced OCR & multi-language support</span>
          </li>
          <li className="flex items-center space-x-3">
            <Check className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Bank-grade 256-bit security & privacy</span>
          </li>
        </ul>

        <button
          onClick={() => onOpenAuth('signup')}
          className="w-full py-4 rounded-xl font-bold text-purple-900 bg-white hover:bg-purple-50 shadow-lg transition-all text-base flex items-center justify-center space-x-2"
        >
          <span>Get Started Free Now</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
};
