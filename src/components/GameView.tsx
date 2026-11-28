/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Gamepad2, Play, RotateCcw, Award, Sparkles, CheckCircle, Trophy, Volume2, VolumeX } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AdBanner } from './AdBanner';

interface CardItem {
  id: number;
  icon: string;
  name: string;
  matched: boolean;
}

export const GameView: React.FC = () => {
  const [gameState, setGameState] = useState<'title' | 'playing' | 'victory'>('title');
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(0);
  const [muted, setMuted] = useState(false);
  const [cards, setCards] = useState<CardItem[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);

  const cardTypes = [
    { icon: '📄', name: 'PDF' },
    { icon: '📝', name: 'Word' },
    { icon: '📊', name: 'Excel' },
    { icon: '📈', name: 'PPT' },
    { icon: '🔒', name: 'Secure' },
    { icon: '⚡', name: 'OCR' }
  ];

  const startGame = () => {
    const deck = [...cardTypes, ...cardTypes]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({ ...item, id: index, matched: false }));
    setCards(deck);
    setSelectedCards([]);
    setScore(0);
    setMoves(0);
    setTimer(0);
    setGameState('playing');
  };

  useEffect(() => {
    let interval: any;
    if (gameState === 'playing') {
      interval = setInterval(() => {
        setTimer(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  const handleCardClick = (index: number) => {
    if (gameState !== 'playing') return;
    if (cards[index].matched || selectedCards.includes(index) || selectedCards.length >= 2) return;

    const newSelected = [...selectedCards, index];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      setMoves(m => m + 1);
      const [firstIndex, secondIndex] = newSelected;
      if (cards[firstIndex].name === cards[secondIndex].name) {
        setCards(prev => prev.map((c, i) => i === firstIndex || i === secondIndex ? { ...c, matched: true } : c));
        setScore(s => {
          const nextScore = s + 50;
          if (nextScore === cardTypes.length * 50) {
            setGameState('victory');
            confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
          }
          return nextScore;
        });
        setSelectedCards([]);
      } else {
        setTimeout(() => {
          setSelectedCards([]);
        }, 800);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 animate-in fade-in duration-300">
      
      <AdBanner />

      {/* Game Shell Container */}
      <div className="bg-gradient-to-b from-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-800 relative overflow-hidden min-h-[550px] flex flex-col justify-between">
        
        {/* Top Game HUD */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-md">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold tracking-tight">PDF Document Match Challenge</h2>
              <p className="text-xs text-purple-300">Test your memory & speed</p>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-sm">
            <button
              onClick={() => setMuted(!muted)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            {gameState === 'playing' && (
              <div className="flex items-center space-x-4 font-mono">
                <span className="text-purple-300">Score: <strong className="text-white">{score}</strong></span>
                <span className="text-purple-300">Time: <strong className="text-white">{timer}s</strong></span>
                <span className="text-purple-300">Moves: <strong className="text-white">{moves}</strong></span>
              </div>
            )}
          </div>
        </div>

        {/* Title Screen State */}
        {gameState === 'title' && (
          <div className="text-center py-16 space-y-6 my-auto">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 to-violet-500 flex items-center justify-center mx-auto shadow-xl shadow-purple-600/30">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h1 className="text-3xl sm:text-4xl font-extrabold">Match the Document Cards</h1>
              <p className="text-slate-400 text-sm">
                Flip matching pairs of PDF, Word, Excel, and OCR document icons in the fewest moves and fastest time!
              </p>
            </div>
            <button
              onClick={startGame}
              className="px-8 py-4 rounded-2xl font-extrabold text-white bg-gradient-to-r from-purple-600 to-violet-500 hover:from-purple-700 hover:to-violet-600 shadow-lg shadow-purple-600/30 transition-all hover:scale-105 flex items-center space-x-2 mx-auto text-base"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Start Game (Press Enter)</span>
            </button>
            <p className="text-xs text-slate-500">Controls: Click cards to flip • Match all pairs to win</p>
          </div>
        )}

        {/* Playing State (Grid Board) */}
        {gameState === 'playing' && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 py-8 max-w-xl mx-auto w-full">
            {cards.map((card, index) => {
              const isFlipped = card.matched || selectedCards.includes(index);
              return (
                <button
                  key={card.id}
                  onClick={() => handleCardClick(index)}
                  className={`h-24 rounded-2xl font-bold text-3xl flex items-center justify-center transition-all transform duration-200 shadow-md ${
                    isFlipped
                      ? 'bg-white text-slate-900 rotate-y-180 scale-105'
                      : 'bg-purple-900/60 hover:bg-purple-800/80 border border-purple-700/50 text-transparent'
                  }`}
                >
                  {isFlipped ? card.icon : '❓'}
                </button>
              );
            })}
          </div>
        )}

        {/* Victory State Modal */}
        {gameState === 'victory' && (
          <div className="text-center py-16 space-y-6 my-auto animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-xl">
              <Award className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-extrabold text-white">Victory! Challenge Completed</h2>
              <p className="text-slate-300 text-sm">
                You matched all document cards in <strong className="text-white">{timer} seconds</strong> with <strong className="text-white">{moves} moves</strong>!
              </p>
            </div>
            <button
              onClick={startGame}
              className="px-8 py-4 rounded-2xl font-bold text-white bg-purple-600 hover:bg-purple-700 shadow-lg transition-all flex items-center space-x-2 mx-auto text-base"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Play Again</span>
            </button>
          </div>
        )}

        {/* Footer info */}
        <div className="text-center text-xs text-slate-500 pt-4 border-t border-slate-800">
          PDF Bloom Interactive Gaming Hub • 60fps Responsive Grid
        </div>

      </div>

    </div>
  );
};
