import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { soundFx } from '../../utils/soundEffects';
import { getStudentProfile, recordLessonResult } from '../../utils/studentStorage';
import { Heart, RotateCcw, Volume2, VolumeX, ArrowLeft, Trophy } from 'lucide-react';

interface Balloon {
  id: number;
  char: string;
  x: number; // percentage across screen 10-90%
  y: number; // percentage from top
  color: string;
  speed: number;
  popped: boolean;
}

const BALLOON_COLORS = [
  'bg-rose-400 border-rose-600',
  'bg-amber-400 border-amber-600',
  'bg-emerald-400 border-emerald-600',
  'bg-sky-400 border-sky-600',
  'bg-purple-400 border-purple-600',
];

const EASY_CHARS = ['f', 'j', 'd', 'k', 's', 'l', 'a', ';', 'e', 'i', 'r', 'u'];
const ADVANCED_CHARS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];

export const BalloonGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());
  const [combo, setCombo] = useState(0);
  const [poppedCount, setPoppedCount] = useState(0);

  const nextId = useRef(1);
  const animFrameRef = useRef<number | null>(null);
  const lastSpawnTime = useRef(Date.now());
  const student = getStudentProfile();

  const startGame = () => {
    setBalloons([]);
    setScore(0);
    setLives(3);
    setIsGameOver(false);
    setIsPlaying(true);
    setCombo(0);
    setPoppedCount(0);
    lastSpawnTime.current = Date.now();
  };

  const spawnBalloon = () => {
    const chars = score > 15 ? ADVANCED_CHARS : EASY_CHARS;
    const char = chars[Math.floor(Math.random() * chars.length)];
    const color = BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)];
    const x = Math.floor(Math.random() * 75) + 12; // 12% to 87%

    const newBalloon: Balloon = {
      id: nextId.current++,
      char,
      x,
      y: 92, // starts near bottom
      color,
      speed: 0.35 + Math.min(score * 0.015, 0.45),
      popped: false,
    };
    setBalloons((prev) => [...prev, newBalloon]);
  };

  // Main game physics tick
  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const gameLoop = () => {
      const now = Date.now();
      // Spawn every 1.6 - 2.5 seconds depending on score
      const spawnInterval = Math.max(1200, 2200 - score * 30);
      if (now - lastSpawnTime.current > spawnInterval) {
        spawnBalloon();
        lastSpawnTime.current = now;
      }

      setBalloons((prev) => {
        const nextList: Balloon[] = [];
        let lostLife = false;

        for (const b of prev) {
          if (b.popped) continue;
          const nextY = b.y - b.speed;
          if (nextY <= 5) {
            // Reached top!
            lostLife = true;
            soundFx.playErrorKey();
          } else {
            nextList.push({ ...b, y: nextY });
          }
        }

        if (lostLife) {
          setLives((l) => {
            const updated = l - 1;
            if (updated <= 0) {
              setIsGameOver(true);
              setIsPlaying(false);
              soundFx.playVictoryFanfare();
            }
            return Math.max(0, updated);
          });
          setCombo(0);
        }

        return nextList;
      });

      animFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animFrameRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, isGameOver, score]);

  // Key press listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying || isGameOver) return;
      const key = e.key.toLowerCase();

      // Find matching balloon lowest on the screen (highest y)
      setBalloons((prev) => {
        let matchIndex = -1;
        let maxY = -1;

        for (let i = 0; i < prev.length; i++) {
          if (!prev[i].popped && prev[i].char === key) {
            if (prev[i].y > maxY) {
              maxY = prev[i].y;
              matchIndex = i;
            }
          }
        }

        if (matchIndex !== -1) {
          // Popped!
          soundFx.playBubblePop();
          setScore((s) => s + 10 + combo * 2);
          setCombo((c) => c + 1);
          setPoppedCount((cnt) => cnt + 1);

          return prev.map((b, idx) =>
            idx === matchIndex ? { ...b, popped: true } : b
          );
        } else {
          // Mistake key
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
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-sky-200 via-sky-100 to-emerald-100 text-slate-800 select-none">
      {/* Top Header */}
      <div className="bg-white/90 backdrop-blur border-b border-sky-200 px-4 py-3 flex items-center justify-between shadow-xs sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-slate-500" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎈</span>
            <h2 className="text-lg font-bold text-slate-900 leading-none">
              Balloon Pop Adventure
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Hearts / Lives */}
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((heartIndex) => (
              <Heart
                key={heartIndex}
                className={`w-6 h-6 transition-all ${
                  heartIndex <= lives
                    ? 'text-rose-500 fill-rose-500 scale-100 animate-pulse'
                    : 'text-slate-300'
                }`}
              />
            ))}
          </div>

          {/* Score */}
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Score</span>
            <span className="text-xl font-black text-sky-600 font-mono">{score}</span>
          </div>

          {/* Combo */}
          <div className="hidden sm:flex flex-col items-center">
            <span className="text-[10px] uppercase font-bold text-slate-400">Streak</span>
            <div className="flex items-center gap-1 text-orange-500 font-black text-xl">
              <span>🔥</span>
              <span className="font-mono">{combo}</span>
            </div>
          </div>

          {/* Mute */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-rose-500" />
            ) : (
              <Volume2 className="w-5 h-5 text-emerald-600" />
            )}
          </button>
        </div>
      </div>

      {/* Game Field */}
      <div className="flex-1 relative overflow-hidden flex flex-col justify-end">
        {/* Floating Clouds Background */}
        <div className="absolute top-10 left-10 text-5xl opacity-40 animate-pulse pointer-events-none">
          ☁️
        </div>
        <div className="absolute top-24 right-16 text-6xl opacity-40 animate-pulse pointer-events-none">
          ☁️
        </div>
        <div className="absolute top-48 left-1/3 text-4xl opacity-30 animate-pulse pointer-events-none">
          ☁️
        </div>

        {/* Start Game Overlay */}
        {!isPlaying && !isGameOver && (
          <div className="absolute inset-0 z-20 bg-sky-900/30 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl border-4 border-amber-300 animate-cute-bounce">
              <div className="text-6xl mb-3">🎈✨</div>
              <h3 className="text-2xl font-black text-slate-900">Balloon Pop!</h3>
              <p className="text-sm text-slate-600 my-3">
                Type the letters on the balloons before they float away into the clouds!
              </p>
              <button
                onClick={startGame}
                className="w-full py-3 px-6 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-lg shadow-lg shadow-amber-300/50 transition-transform transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Start Game! 🚀
              </button>
            </div>
          </div>
        )}

        {/* Game Over Modal */}
        {isGameOver && (
          <div className="absolute inset-0 z-20 bg-sky-900/40 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl border-4 border-rose-300">
              <div className="text-5xl mb-2">🎉</div>
              <h3 className="text-2xl font-black text-slate-900">Game Over!</h3>
              <p className="text-sm text-slate-500 mt-1">Fantastic balloon popping!</p>

              <div className="my-4 p-4 bg-sky-50 rounded-2xl border border-sky-100 flex justify-around">
                <div>
                  <span className="text-xs text-slate-400 uppercase font-bold block">
                    Final Score
                  </span>
                  <span className="text-2xl font-black text-sky-600 font-mono">
                    {score}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 uppercase font-bold block">
                    Balloons Popped
                  </span>
                  <span className="text-2xl font-black text-emerald-600 font-mono">
                    {poppedCount}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={startGame}
                  className="flex-1 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold flex items-center justify-center gap-2 shadow-md shadow-amber-300/50"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
                <button
                  onClick={onBack}
                  className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold"
                >
                  Quit
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Animated Balloons in Flight */}
        {balloons.map((b) => {
          if (b.popped) return null;
          return (
            <div
              key={b.id}
              className="absolute transition-all duration-75 flex flex-col items-center pointer-events-none transform -translate-x-1/2"
              style={{
                left: `${b.x}%`,
                top: `${b.y}%`,
              }}
            >
              {/* Balloon Oval */}
              <div
                className={`w-14 sm:w-16 h-18 sm:h-20 rounded-full border-3 shadow-lg flex items-center justify-center font-mono font-black text-2xl sm:text-3xl text-white ${b.color}`}
              >
                {b.char.toUpperCase()}
              </div>
              {/* Balloon knot & string */}
              <div className="w-1.5 h-1.5 bg-slate-600 rounded-full -mt-0.5" />
              <div className="w-0.5 h-6 bg-slate-400 opacity-60" />
            </div>
          );
        })}

        {/* Grassy ground footer */}
        <div className="h-16 bg-gradient-to-t from-emerald-500 to-emerald-400 border-t-4 border-emerald-600 flex items-center justify-center text-white font-bold text-xs sm:text-sm">
          <span>🌿 Type the letter inside each balloon to pop it! 🌿</span>
        </div>
      </div>
    </div>
  );
};
