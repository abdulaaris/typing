import React, { useState, useEffect, useRef } from 'react';
import { soundFx } from '../../utils/soundEffects';
import { Shield, RotateCcw, Volume2, VolumeX, ArrowLeft, Zap } from 'lucide-react';

interface Meteor {
  id: number;
  word: string;
  typedLength: number;
  x: number; // 10% to 80%
  y: number; // 0% to 90%
  speed: number;
  icon: string;
}

const SPACE_WORDS = [
  'star', 'moon', 'mars', 'sun', 'nova', 'ship', 'zoom', 'beam', 'sky', 'comet',
  'orbit', 'dust', 'glow', 'rock', 'spark', 'fast', 'dark', 'play', 'cool'
];

const METEOR_ICONS = ['☄️', '🪐', '🛸', '🛰️', '⭐'];

export const SpaceDefenderGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [meteors, setMeteors] = useState<Meteor[]>([]);
  const [score, setScore] = useState(0);
  const [shields, setShields] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());
  const [combo, setCombo] = useState(0);

  const nextId = useRef(1);
  const animFrameRef = useRef<number | null>(null);
  const lastSpawn = useRef(Date.now());
  const targetMeteorId = useRef<number | null>(null);

  const startGame = () => {
    setMeteors([]);
    setScore(0);
    setShields(3);
    setIsGameOver(false);
    setIsPlaying(true);
    setCombo(0);
    targetMeteorId.current = null;
    lastSpawn.current = Date.now();
  };

  const spawnMeteor = () => {
    const word = SPACE_WORDS[Math.floor(Math.random() * SPACE_WORDS.length)];
    const icon = METEOR_ICONS[Math.floor(Math.random() * METEOR_ICONS.length)];
    const x = Math.floor(Math.random() * 70) + 15;

    const newMeteor: Meteor = {
      id: nextId.current++,
      word,
      typedLength: 0,
      x,
      y: 5,
      speed: 0.18 + Math.min(score * 0.008, 0.35),
      icon,
    };
    setMeteors((prev) => [...prev, newMeteor]);
  };

  // Game loop
  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const loop = () => {
      const now = Date.now();
      const interval = Math.max(1600, 3200 - score * 30);
      if (now - lastSpawn.current > interval) {
        spawnMeteor();
        lastSpawn.current = now;
      }

      setMeteors((prev) => {
        const nextList: Meteor[] = [];
        let hitEarth = false;

        for (const m of prev) {
          const nextY = m.y + m.speed;
          if (nextY >= 82) {
            // Impact!
            hitEarth = true;
            soundFx.playErrorKey();
            if (targetMeteorId.current === m.id) {
              targetMeteorId.current = null;
            }
          } else {
            nextList.push({ ...m, y: nextY });
          }
        }

        if (hitEarth) {
          setShields((s) => {
            const nextShield = s - 1;
            if (nextShield <= 0) {
              setIsGameOver(true);
              setIsPlaying(false);
              soundFx.playVictoryFanfare();
            }
            return Math.max(0, nextShield);
          });
          setCombo(0);
        }

        return nextList;
      });

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, isGameOver, score]);

  // Typing logic
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying || isGameOver) return;
      const key = e.key.toLowerCase();

      setMeteors((prev) => {
        // If we already have a locked target
        let targetIndex = -1;
        if (targetMeteorId.current !== null) {
          targetIndex = prev.findIndex((m) => m.id === targetMeteorId.current);
        }

        // If no locked target or target lost, find one starting with this letter
        if (targetIndex === -1) {
          // pick lowest on screen that starts with this key
          let bestIdx = -1;
          let highestY = -1;
          for (let i = 0; i < prev.length; i++) {
            if (prev[i].word[0] === key && prev[i].y > highestY) {
              highestY = prev[i].y;
              bestIdx = i;
            }
          }
          targetIndex = bestIdx;
        }

        if (targetIndex !== -1) {
          const m = prev[targetIndex];
          const expectedChar = m.word[m.typedLength];

          if (key === expectedChar) {
            // Hit!
            soundFx.playLaser();
            const nextLen = m.typedLength + 1;
            targetMeteorId.current = m.id;

            if (nextLen >= m.word.length) {
              // Destroyed meteor!
              soundFx.playCorrectKey(combo + 1);
              setScore((s) => s + m.word.length * 10 + combo * 5);
              setCombo((c) => c + 1);
              targetMeteorId.current = null;
              return prev.filter((item) => item.id !== m.id);
            } else {
              return prev.map((item, idx) =>
                idx === targetIndex ? { ...item, typedLength: nextLen } : item
              );
            }
          } else {
            // Miss
            soundFx.playErrorKey();
            setCombo(0);
            return prev;
          }
        } else {
          // Miss
          soundFx.playErrorKey();
          setCombo(0);
          return prev;
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, isGameOver, combo]);

  const toggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-white select-none relative overflow-hidden">
      {/* Space stars in background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-black pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-30 bg-slate-900/80 backdrop-blur border-b border-indigo-900/50 px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🚀</span>
            <h2 className="text-lg font-bold text-cyan-300 leading-none">
              Space Word Defender
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Shields */}
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((shieldIdx) => (
              <Shield
                key={shieldIdx}
                className={`w-6 h-6 transition-all ${
                  shieldIdx <= shields
                    ? 'text-cyan-400 fill-cyan-400/30'
                    : 'text-slate-700'
                }`}
              />
            ))}
          </div>

          {/* Score */}
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Score</span>
            <span className="text-xl font-black text-cyan-400 font-mono">{score}</span>
          </div>

          {/* Streak */}
          <div className="hidden sm:flex flex-col items-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Streak</span>
            <div className="flex items-center gap-1 text-amber-400 font-black text-xl">
              <Zap className="w-5 h-5 fill-amber-400" />
              <span className="font-mono">{combo}</span>
            </div>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-rose-400" />
            ) : (
              <Volume2 className="w-5 h-5 text-emerald-400" />
            )}
          </button>
        </div>
      </div>

      {/* Main cosmic game area */}
      <div className="flex-1 relative overflow-hidden flex flex-col justify-end">
        {/* Start Modal */}
        {!isPlaying && !isGameOver && (
          <div className="absolute inset-0 z-20 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-slate-900 border-2 border-cyan-500/80 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl animate-cute-bounce">
              <div className="text-6xl mb-3">🛸🌌</div>
              <h3 className="text-2xl font-black text-cyan-300">Space Defender</h3>
              <p className="text-sm text-slate-300 my-3">
                Type the words on incoming meteors to fire your cosmic defense lasers!
              </p>
              <button
                onClick={startGame}
                className="w-full py-3 px-6 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-lg shadow-lg shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5"
              >
                Launch Defense! 🚀
              </button>
            </div>
          </div>
        )}

        {/* Game Over Modal */}
        {isGameOver && (
          <div className="absolute inset-0 z-20 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-slate-900 border-2 border-rose-500 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl">
              <div className="text-5xl mb-2">💥</div>
              <h3 className="text-2xl font-black text-rose-400">Shields Depleted!</h3>
              <p className="text-sm text-slate-300 mt-1">
                You defended the galaxy with pride!
              </p>

              <div className="my-4 p-4 bg-slate-800/80 rounded-2xl border border-slate-700 flex justify-around">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-bold block">
                    Final Score
                  </span>
                  <span className="text-2xl font-black text-cyan-400 font-mono">
                    {score}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={startGame}
                  className="flex-1 py-3 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Defend Again</span>
                </button>
                <button
                  onClick={onBack}
                  className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Quit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Incoming Meteors */}
        {meteors.map((m) => {
          const isTargeted = targetMeteorId.current === m.id;
          return (
            <div
              key={m.id}
              className={`absolute transition-all duration-75 flex flex-col items-center pointer-events-none transform -translate-x-1/2 ${
                isTargeted ? 'scale-110 z-10' : ''
              }`}
              style={{
                left: `${m.x}%`,
                top: `${m.y}%`,
              }}
            >
              <div className="text-2xl sm:text-3xl mb-1 filter drop-shadow-md">
                {m.icon}
              </div>
              <div
                className={`px-3 py-1 rounded-xl font-mono font-bold text-sm sm:text-base border backdrop-blur-sm ${
                  isTargeted
                    ? 'bg-cyan-950/90 border-cyan-400 text-cyan-300 shadow-md shadow-cyan-500/50'
                    : 'bg-slate-900/90 border-slate-700 text-slate-200'
                }`}
              >
                <span className="text-emerald-400 font-black">
                  {m.word.slice(0, m.typedLength)}
                </span>
                <span className="text-white underline">
                  {m.word[m.typedLength]}
                </span>
                <span className="text-slate-400">
                  {m.word.slice(m.typedLength + 1)}
                </span>
              </div>
            </div>
          );
        })}

        {/* Earth Base Station at Bottom */}
        <div className="h-20 bg-gradient-to-t from-indigo-950 via-slate-900 to-transparent border-t border-cyan-500/40 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-2 text-cyan-300 font-bold text-xs sm:text-sm">
            <span>🛡️ Planet Earth Defense Station Ready</span>
          </div>
          <div className="text-2xl animate-bounce">🌍</div>
        </div>
      </div>
    </div>
  );
};
