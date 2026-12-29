import React from 'react';
import {
  KEYBOARD_ROWS,
  KeyDefinition,
  FingerType,
  FINGER_COLORS,
} from '../utils/keyboardLayout';

interface InteractiveKeyboardProps {
  targetKey: string;
  lastPressedKey: string | null;
  isMistake: boolean;
  activeFinger: FingerType | null;
  onBackspaceClick?: () => void;
}

export const InteractiveKeyboard: React.FC<InteractiveKeyboardProps> = ({
  targetKey,
  lastPressedKey,
  isMistake,
  activeFinger,
  onBackspaceClick,
}) => {
  const normTarget = targetKey.toUpperCase();
  const normPressed = lastPressedKey?.toUpperCase() || null;

  const isKeyTarget = (key: KeyDefinition) => {
    if (targetKey === ' ' && key.code === 'Space') return true;
    if (key.primary.toUpperCase() === normTarget) return true;
    if (key.secondary && key.secondary === targetKey) return true;
    return false;
  };

  const isKeyPressed = (key: KeyDefinition) => {
    if (!normPressed) return false;
    if (lastPressedKey === ' ' && key.code === 'Space') return true;
    if (key.primary.toUpperCase() === normPressed) return true;
    if (key.secondary && key.secondary === lastPressedKey) return true;
    return false;
  };

  return (
    <div className="keyboard-shell w-full max-w-4xl mx-auto p-3 sm:p-4 select-none">
      {/* Keyboard Grid */}
      <div className="keyboard-rows flex flex-col">
        {KEYBOARD_ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="keyboard-row flex justify-center w-full">
            {row.map((key) => {
              const target = isKeyTarget(key);
              const pressed = isKeyPressed(key);
              const fingerColor = FINGER_COLORS[key.finger];
              const isBackspaceKey = key.code === 'Backspace';

              // Styling computation
              let keyBg = fingerColor.bg;
              let keyBorder = fingerColor.border;
              let keyText = fingerColor.text;
              let extraClasses = 'shadow-[0_4px_0_rgba(0,0,0,0.15)] active:translate-y-1 active:shadow-none';

              if (isMistake && isBackspaceKey) {
                // Highlight Backspace when a mistake happens so student knows how to correct!
                keyBg = 'bg-amber-400 text-slate-900';
                keyBorder = 'border-amber-500';
                keyText = 'text-slate-950 font-black';
                extraClasses = 'ring-4 ring-amber-300 ring-offset-2 ring-offset-slate-800 scale-105 z-20 animate-pulse cursor-pointer';
              } else if (target) {
                keyBg = fingerColor.activeBg;
                keyBorder = 'border-white';
                keyText = 'text-white font-black';
                extraClasses = 'ring-4 ring-amber-300 ring-offset-2 ring-offset-slate-800 scale-105 z-10 animate-bounce duration-300';
              } else if (pressed) {
                if (isMistake) {
                  keyBg = 'bg-rose-500 text-white';
                  keyBorder = 'border-rose-600';
                  extraClasses = 'animate-wiggle translate-y-1 shadow-none';
                } else {
                  keyBg = 'bg-emerald-400 text-slate-900';
                  keyBorder = 'border-emerald-500';
                  extraClasses = 'translate-y-1 shadow-none';
                }
              }

              const widthClass = key.width || 'flex-1 min-w-[26px] sm:min-w-[40px]';

              return (
                <div
                  key={key.code}
                  onClick={() => {
                    if (isBackspaceKey && onBackspaceClick) {
                      onBackspaceClick();
                    }
                  }}
                  className={`keyboard-key relative flex flex-col items-center justify-center h-10 sm:h-12 md:h-14 rounded-xl border-b-3 transition-all text-xs sm:text-sm font-semibold cursor-default ${widthClass} ${keyBg} ${keyBorder} ${keyText} ${extraClasses}`}
                >
                  {/* Tactile bumps for F and J home row anchors */}
                  {key.isHomeKey && (
                    <div className="absolute bottom-1 w-2.5 sm:w-3.5 h-1 bg-slate-700/60 rounded-full" />
                  )}

                  {/* Secondary symbol on number row */}
                  {key.secondary && (
                    <span className="text-[9px] sm:text-[11px] leading-tight opacity-75">
                      {key.secondary}
                    </span>
                  )}

                  <span className={"leading-tight font-bold " + (isBackspaceKey ? "backspace-label" : "")}>
                    {key.code === 'Space'
                      ? '— SPACEBAR —'
                      : isBackspaceKey && isMistake
                      ? '⌫ Fix'
                      : key.primary}
                  </span>
                  {isBackspaceKey && <span className="backspace-short" aria-hidden="true">⌫</span>}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Elementary Finger Color Guide Legend */}
      <div className="keyboard-legend flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-slate-400 font-medium">
          <span>Finger Zones:</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-700/80 text-rose-300">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span>Pinky</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-700/80 text-amber-300">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>Ring</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-700/80 text-emerald-300">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>Middle</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-700/80 text-sky-300">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            <span>Pointer</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-700/80 text-purple-300">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
            <span>Thumb</span>
          </div>
        </div>
      </div>
    </div>
  );
};
