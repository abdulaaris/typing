import React, { useState } from 'react';
import { BalloonGame } from './games/BalloonGame';
import { SpaceDefenderGame } from './games/SpaceDefenderGame';
import { Gamepad2, Play, Trophy, Sparkles } from 'lucide-react';

export const GamesHub: React.FC<{ onBackToLessons: () => void }> = ({ onBackToLessons }) => {
  const [activeGame, setActiveGame] = useState<'hub' | 'balloon' | 'space'>('hub');

  if (activeGame === 'balloon') {
    return <BalloonGame onBack={() => setActiveGame('hub')} />;
  }

  if (activeGame === 'space') {
    return <SpaceDefenderGame onBack={() => setActiveGame('hub')} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Banner */}
        <div className="bg-gradient-to-r from-purple-500 via-indigo-500 to-sky-500 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full inline-block mb-3">
              Arcade Typing Zone
            </span>
            <h1 className="text-2xl sm:text-4xl font-black leading-tight font-display">
              Typing Games Arcade
            </h1>
            <p className="text-sm sm:text-base opacity-95 mt-2 font-medium">
              Reinforce muscle memory, finger agility, and typing speed through high-energy,
              gamified arcade challenges!
            </p>
          </div>
          <div className="absolute right-6 -bottom-4 text-7xl sm:text-9xl opacity-20 pointer-events-none select-none">
            🎮
          </div>
        </div>

        {/* Game Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Game 1: Balloon Pop */}
          <div
            onClick={() => setActiveGame('balloon')}
            className="group bg-white rounded-3xl p-6 border-2 border-slate-200 hover:border-sky-400 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="h-44 rounded-2xl bg-gradient-to-b from-sky-200 to-sky-100 flex items-center justify-center text-7xl shadow-inner mb-5 group-hover:scale-[1.02] transition-transform relative overflow-hidden">
                <span className="animate-cute-bounce">🎈</span>
                <span className="text-4xl absolute bottom-3 right-6 animate-pulse">☁️</span>
                <span className="text-3xl absolute top-3 left-6 animate-pulse">☁️</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full">
                  Beginner to Intermediate
                </span>
                <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                  Pop Sounds
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-sky-600 transition-colors">
                Balloon Pop Adventure
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                Type the letters on colorful balloons before they drift into the clouds. Earn
                multipliers with combo streaks and pop your way to the top score!
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">
                Reinforces: Home Row & Single Keys
              </span>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 group-hover:bg-sky-600 text-white font-bold text-sm shadow-md shadow-sky-300/40 transition-all">
                <Play className="w-4 h-4 fill-current" />
                <span>Play Now</span>
              </button>
            </div>
          </div>

          {/* Game 2: Space Defender */}
          <div
            onClick={() => setActiveGame('space')}
            className="group bg-white rounded-3xl p-6 border-2 border-slate-200 hover:border-indigo-400 hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="h-44 rounded-2xl bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-900 flex items-center justify-center text-7xl shadow-inner mb-5 group-hover:scale-[1.02] transition-transform relative overflow-hidden">
                <span className="animate-cute-bounce">🛸</span>
                <span className="text-3xl absolute top-4 right-8">☄️</span>
                <span className="text-2xl absolute bottom-4 left-8 text-cyan-400">⚡</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full">
                  All Elementary Grades
                </span>
                <span className="text-xs font-bold text-cyan-700 bg-cyan-100 px-2 py-0.5 rounded-full">
                  Laser SFX
                </span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                Space Word Defender
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                Cosmic asteroids and alien probes are entering Earth atmosphere. Type target
                space words to fire high-energy plasma defense lasers!
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400">
                Reinforces: Full Words & Word Flow
              </span>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 group-hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-300/40 transition-all">
                <Play className="w-4 h-4 fill-current" />
                <span>Play Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
