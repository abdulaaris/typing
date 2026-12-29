import React from 'react';
import { FingerType, FINGER_NAMES, FINGER_COLORS } from '../utils/keyboardLayout';

interface HandsGuideProps {
  activeFinger: FingerType | null;
  targetKey: string;
}

export const HandsGuide: React.FC<HandsGuideProps> = ({ activeFinger, targetKey }) => {
  const getFingerHighlightClass = (finger: FingerType) => {
    const isActive = activeFinger === finger;
    if (isActive) {
      return 'fill-amber-400 stroke-amber-600 stroke-2 filter drop-shadow(0 0 8px rgba(245,158,11,0.8)) animate-pulse';
    }
    return 'fill-amber-100 hover:fill-amber-200 stroke-amber-300 stroke-1 transition-colors';
  };

  const activeColor = activeFinger ? FINGER_COLORS[activeFinger] : null;

  return (
    <div className="lesson-hands flex flex-col items-center justify-center p-3 bg-white/80 backdrop-blur rounded-2xl border border-slate-200/80 shadow-xs">
      <span className="hands-kicker">FINGER GUIDE</span>
      {/* Current Instruction Banner */}
      <div className="hands-label flex flex-wrap justify-center items-center gap-2 mb-2 text-sm font-medium">
        <span className="text-slate-500">Press key:</span>
        <span className="inline-flex items-center justify-center min-w-7 h-7 px-2 bg-slate-900 text-white font-mono font-bold text-sm rounded-lg shadow-xs">
          {targetKey === ' ' ? 'SPACE' : targetKey}
        </span>
        <span className="text-slate-400">with</span>
        {activeFinger ? (
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${activeColor?.pillBg}`}>
            {FINGER_NAMES[activeFinger]}
          </span>
        ) : (
          <span className="text-slate-600">Home Position</span>
        )}
      </div>

      {/* Side-by-side Hands SVG */}
      <div className="hands-diagram flex items-center justify-center gap-4 w-full px-2">
        {/* Left Hand */}
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 140 130"
            className="w-28 sm:w-36 h-auto drop-shadow-sm select-none"
            aria-label="Left hand finger guide"
          >
            {/* Palm base */}
            <path
              d="M 25 80 C 25 115, 105 115, 105 80 C 105 70, 95 65, 85 65 C 75 65, 65 65, 50 65 C 35 65, 25 70, 25 80 Z"
              className="fill-amber-100/90 stroke-amber-300 stroke-1"
            />
            {/* Left Pinky */}
            <rect
              x="20"
              y="38"
              width="14"
              height="40"
              rx="7"
              className={getFingerHighlightClass('left-pinky')}
            />
            {/* Left Ring */}
            <rect
              x="38"
              y="22"
              width="15"
              height="55"
              rx="7.5"
              className={getFingerHighlightClass('left-ring')}
            />
            {/* Left Middle */}
            <rect
              x="57"
              y="12"
              width="16"
              height="65"
              rx="8"
              className={getFingerHighlightClass('left-middle')}
            />
            {/* Left Pointer / Index */}
            <rect
              x="77"
              y="20"
              width="16"
              height="58"
              rx="8"
              className={getFingerHighlightClass('left-index')}
            />
            {/* Left Thumb */}
            <path
              d="M 92 75 C 92 65, 115 50, 125 58 C 132 64, 120 85, 105 85 Z"
              className={getFingerHighlightClass('thumb')}
            />
            {/* Labels on fingers */}
            <text x="27" y="58" className="text-[9px] font-bold fill-slate-700 pointer-events-none select-none text-center">A</text>
            <text x="45" y="44" className="text-[9px] font-bold fill-slate-700 pointer-events-none select-none text-center">S</text>
            <text x="65" y="34" className="text-[9px] font-bold fill-slate-700 pointer-events-none select-none text-center">D</text>
            <text x="85" y="42" className="text-[9px] font-bold fill-slate-700 pointer-events-none select-none text-center">F</text>
          </svg>
          <span className="text-xs font-semibold text-slate-500 mt-1">Left Hand</span>
        </div>

        {/* Right Hand */}
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 140 130"
            className="w-28 sm:w-36 h-auto drop-shadow-sm select-none"
            aria-label="Right hand finger guide"
          >
            {/* Palm base */}
            <path
              d="M 35 80 C 35 115, 115 115, 115 80 C 115 70, 105 65, 90 65 C 75 65, 65 65, 55 65 C 45 65, 35 70, 35 80 Z"
              className="fill-amber-100/90 stroke-amber-300 stroke-1"
            />
            {/* Right Thumb */}
            <path
              d="M 48 75 C 48 65, 25 50, 15 58 C 8 64, 20 85, 35 85 Z"
              className={getFingerHighlightClass('thumb')}
            />
            {/* Right Pointer / Index */}
            <rect
              x="47"
              y="20"
              width="16"
              height="58"
              rx="8"
              className={getFingerHighlightClass('right-index')}
            />
            {/* Right Middle */}
            <rect
              x="67"
              y="12"
              width="16"
              height="65"
              rx="8"
              className={getFingerHighlightClass('right-middle')}
            />
            {/* Right Ring */}
            <rect
              x="87"
              y="22"
              width="15"
              height="55"
              rx="7.5"
              className={getFingerHighlightClass('right-ring')}
            />
            {/* Right Pinky */}
            <rect
              x="106"
              y="38"
              width="14"
              height="40"
              rx="7"
              className={getFingerHighlightClass('right-pinky')}
            />
            {/* Labels on fingers */}
            <text x="55" y="42" className="text-[9px] font-bold fill-slate-700 pointer-events-none select-none text-center">J</text>
            <text x="75" y="34" className="text-[9px] font-bold fill-slate-700 pointer-events-none select-none text-center">K</text>
            <text x="94" y="44" className="text-[9px] font-bold fill-slate-700 pointer-events-none select-none text-center">L</text>
            <text x="113" y="58" className="text-[9px] font-bold fill-slate-700 pointer-events-none select-none text-center">;</text>
          </svg>
          <span className="text-xs font-semibold text-slate-500 mt-1">Right Hand</span>
        </div>
      </div>
    </div>
  );
};
