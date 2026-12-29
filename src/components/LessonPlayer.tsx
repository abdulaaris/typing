import React, { useState, useEffect, useRef, useCallback, useLayoutEffect } from 'react';
import confetti from 'canvas-confetti';
import { Lesson, getNextLesson } from '../data/lessonsData';
import { InteractiveKeyboard } from './InteractiveKeyboard';
import { HandsGuide } from './HandsGuide';
import { getFingerForKey, FingerType } from '../utils/keyboardLayout';
import { soundFx } from '../utils/soundEffects';
import { recordLessonResult, getStudentProfile } from '../utils/studentStorage';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Home,
  CheckCircle2,
  Award,
  Trophy,
} from 'lucide-react';

interface LessonPlayerProps {
  lesson: Lesson;
  onBackToCurriculum: () => void;
  onSelectLesson: (lesson: Lesson) => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  lesson,
  onBackToCurriculum,
  onSelectLesson,
}) => {
  const [typedIndex, setTypedIndex] = useState(0);
  const [mistakeIndex, setMistakeIndex] = useState<number | null>(null);
  const [mistakeHistory, setMistakeHistory] = useState<number[]>([]);
  const [wrongKeyTyped, setWrongKeyTyped] = useState<string | null>(null);
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [totalKeyStrokes, setTotalKeyStrokes] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [stars, setStars] = useState(3);
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());
  const [lastPressedKey, setLastPressedKey] = useState<string | null>(null);
  const [isLastMistake, setIsLastMistake] = useState(false);
  const [newBadges, setNewBadges] = useState<string[]>([]);

  const text = lesson.textToType;
  const currentTargetChar = text[typedIndex] || '';
  const currentFinger: FingerType | null = currentTargetChar
    ? getFingerForKey(currentTargetChar)
    : null;

  const timerRef = useRef<number | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const textWindowRef = useRef<HTMLDivElement>(null);
  const charMeasureRef = useRef<HTMLSpanElement>(null);
  const [pageSize,setPageSize] = useState(48);
  useLayoutEffect(() => {
    const region = textWindowRef.current;
    const cell = charMeasureRef.current;
    if (!region || !cell) return;
    const recalculate = () => {
      const rect = cell.getBoundingClientRect();
      const gap = parseFloat(getComputedStyle(region).columnGap) || 3;
      const rows = Math.max(1,Math.floor((region.clientHeight+gap)/(rect.height+gap)));
      const cols = Math.max(1,Math.floor((region.clientWidth+gap)/(rect.width+gap)));
      setPageSize(old => old===rows*cols?old:rows*cols);
    };
    recalculate();
    const resize = new ResizeObserver(recalculate);
    resize.observe(region); resize.observe(cell);
    return () => resize.disconnect();
  }, [lesson.id]);
  const studentProfile = getStudentProfile();

  // Reset state when lesson changes
  useEffect(() => {
    setTypedIndex(0);
    setMistakeIndex(null);
    setMistakeHistory([]);
    setWrongKeyTyped(null);
    setTotalMistakes(0);
    setTotalKeyStrokes(0);
    setCombo(0);
    setMaxCombo(0);
    setStartTime(null);
    setElapsedTime(0);
    setIsCompleted(false);
    setWpm(0);
    setAccuracy(100);
    setStars(3);
    setLastPressedKey(null);
    setIsLastMistake(false);
    setNewBadges([]);

    // Focus input container
    if (playerRef.current) {
      playerRef.current.focus();
    }
  }, [lesson]);

  // Timer loop
  useEffect(() => {
    if (startTime && !isCompleted) {
      timerRef.current = window.setInterval(() => {
        const now = Date.now();
        const seconds = Math.max(1, Math.floor((now - startTime) / 1000));
        setElapsedTime(seconds);

        // Calculate real-time WPM: (correct characters / 5) / (minutes)
        const minutes = seconds / 60;
        const currentWpm = Math.round(typedIndex / 5 / (minutes || 1 / 60));
        setWpm(currentWpm);
      }, 500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTime, isCompleted, typedIndex]);

  // Complete lesson celebration
  const completeLesson = useCallback(
    (finalMistakes: number, finalKeystrokes: number) => {
      setIsCompleted(true);
      const seconds = startTime ? Math.max(1, (Date.now() - startTime) / 1000) : 1;
      const finalWpm = Math.max(5, Math.round(text.length / 5 / (seconds / 60)));
      const finalAccuracy = Math.max(
        0,
        Math.round(((finalKeystrokes - finalMistakes) / (finalKeystrokes || 1)) * 100)
      );

      // Star calculation
      let calculatedStars = 1;
      if (finalAccuracy >= 95 && finalWpm >= 15) calculatedStars = 3;
      else if (finalAccuracy >= 88 || finalWpm >= 10) calculatedStars = 2;

      setWpm(finalWpm);
      setAccuracy(finalAccuracy);
      setStars(calculatedStars);

      // Audio & Confetti
      soundFx.playVictoryFanfare();
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#fbbf24', '#f472b6', '#34d399', '#a855f7'],
      });

      // Save student progress
      const result = recordLessonResult(
        lesson.id,
        finalWpm,
        finalAccuracy,
        calculatedStars,
        Math.round(text.length / 5)
      );
      if (result.newBadges.length > 0) {
        setNewBadges(result.newBadges.map((b) => b.title));
      }
    },
    [startTime, text.length, lesson.id]
  );

  // Key press listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore system shortcuts
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (isCompleted) return;

      // Prevent scrolling on Space
      if (e.key === ' ') {
        e.preventDefault();
      }

      // Ignore modifier keys alone
      if (['Shift', 'CapsLock', 'Tab', 'Alt', 'Control', 'Meta'].includes(e.key)) {
        return;
      }

      // Handle Backspace to correct mistakes or step back
      if (e.key === 'Backspace') {
        e.preventDefault();
        soundFx.playCorrectKey(0, false, 'Backspace');

        if (mistakeIndex !== null) {
          // Erase the active mistake!
          setMistakeIndex(null);
          setWrongKeyTyped(null);
          setIsLastMistake(false);
          setLastPressedKey('Backspace');
        } else if (typedIndex > 0) {
          // Step back 1 character to correct
          const prevIndex = typedIndex - 1;
          setTypedIndex(prevIndex);
          setMistakeIndex(null);
          setWrongKeyTyped(null);
          setIsLastMistake(false);
          setLastPressedKey('Backspace');
          setMistakeHistory((prev) => prev.filter((idx) => idx !== prevIndex));
        }
        return;
      }

      // Start timer on first keystroke
      if (!startTime) {
        setStartTime(Date.now());
      }

      setLastPressedKey(e.key);
      const expectedChar = text[typedIndex];
      const newKeystrokes = totalKeyStrokes + 1;
      setTotalKeyStrokes(newKeystrokes);

      if (e.key === expectedChar) {
        // Correct key!
        const newCombo = combo + 1;
        setCombo(newCombo);
        if (newCombo > maxCombo) setMaxCombo(newCombo);

        setIsLastMistake(false);
        setMistakeIndex(null);
        setWrongKeyTyped(null);
        soundFx.playCorrectKey(newCombo, e.key === ' ', e.code);

        if (newCombo > 0 && newCombo % 15 === 0) {
          soundFx.playComboCheer();
        }

        const nextIndex = typedIndex + 1;
        setTypedIndex(nextIndex);

        // Update accuracy
        const currentAccuracy = Math.round(
          ((newKeystrokes - totalMistakes) / newKeystrokes) * 100
        );
        setAccuracy(currentAccuracy);

        // Check if finished
        if (nextIndex >= text.length) {
          completeLesson(totalMistakes, newKeystrokes);
        }
      } else {
        // Mistake!
        const newMistakes = totalMistakes + 1;
        setTotalMistakes(newMistakes);
        setMistakeIndex(typedIndex);
        setMistakeHistory((prev) => (prev.includes(typedIndex) ? prev : [...prev, typedIndex]));
        setWrongKeyTyped(e.key);
        setCombo(0);
        setIsLastMistake(true);
        soundFx.playErrorKey();

        const currentAccuracy = Math.max(
          0,
          Math.round(((newKeystrokes - newMistakes) / newKeystrokes) * 100)
        );
        setAccuracy(currentAccuracy);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    typedIndex,
    startTime,
    isCompleted,
    text,
    combo,
    maxCombo,
    totalMistakes,
    totalKeyStrokes,
    completeLesson,
  ]);

  const toggleSound = () => {
    const muted = soundFx.toggleMute();
    setIsMuted(muted);
  };

  const restartLesson = () => {
    setTypedIndex(0);
    setMistakeIndex(null);
    setMistakeHistory([]);
    setWrongKeyTyped(null);
    setTotalMistakes(0);
    setTotalKeyStrokes(0);
    setCombo(0);
    setStartTime(null);
    setElapsedTime(0);
    setIsCompleted(false);
    setWpm(0);
    setAccuracy(100);
    setLastPressedKey(null);
    setIsLastMistake(false);
  };

  const handleBackspaceClick = () => {
    soundFx.playCorrectKey(0, false);
    if (mistakeIndex !== null) {
      // Erase active mistake!
      setMistakeIndex(null);
      setWrongKeyTyped(null);
      setIsLastMistake(false);
      setLastPressedKey('Backspace');
    } else if (typedIndex > 0) {
      // Step back 1 character
      const prevIndex = typedIndex - 1;
      setTypedIndex(prevIndex);
      setMistakeIndex(null);
      setWrongKeyTyped(null);
      setIsLastMistake(false);
      setLastPressedKey('Backspace');
      setMistakeHistory((prev) => prev.filter((idx) => idx !== prevIndex));
    }
  };

  const nextLesson = getNextLesson(lesson.id);
  const progressPercent = Math.min(100, Math.round((typedIndex / text.length) * 100));
  // Long passages advance automatically, while the keyboard and the workspace never scroll.
  const pageStart = Math.floor(Math.min(typedIndex, Math.max(0,text.length-1)) / pageSize) * pageSize;
  const pageCount = Math.max(1,Math.ceil(text.length/pageSize));
  const currentPage = Math.floor(pageStart/pageSize)+1;
  const visibleText = text.slice(pageStart,pageStart+pageSize);


  return (
    <div
      ref={playerRef}
      tabIndex={0}
      className="academy-lesson outline-none focus:outline-none flex flex-col min-h-screen text-slate-800"
    >
      {/* Top Header & Controls */}
      <div className="lesson-topbar px-4 py-3 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          {/* Back button & Lesson Info */}
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToCurriculum}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
            >
              <Home className="w-4 h-4 text-slate-500" />
              <span>Lessons</span>
            </button>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700 block">
                {lesson.unitTitle}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                {lesson.title}
              </h2>
            </div>
          </div>

          {/* Real-time stats panel */}
          <div className="flex items-center gap-3 sm:gap-6">
            {/* WPM */}
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Speed</span>
              <div className="flex items-baseline gap-0.5">
                <span className="text-xl sm:text-2xl font-black text-sky-600 font-mono">
                  {wpm}
                </span>
                <span className="text-[10px] font-bold text-slate-400">WPM</span>
              </div>
            </div>

            {/* Accuracy */}
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Accuracy</span>
              <div className="flex items-baseline gap-0.5">
                <span
                  className={`text-xl sm:text-2xl font-black font-mono ${
                    accuracy >= 90 ? 'text-emerald-600' : 'text-amber-500'
                  }`}
                >
                  {accuracy}%
                </span>
              </div>
            </div>

            {/* Streak Combo */}
            <div className="hidden sm:flex flex-col items-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Combo</span>
              <div className="flex items-center gap-1 text-orange-500 font-black text-xl">
                <span>🔥</span>
                <span className="font-mono">{combo}</span>
              </div>
            </div>

            {/* Sound & Restart Buttons */}
            <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
              <button
                onClick={toggleSound}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                title={isMuted ? 'Turn Sound On' : 'Turn Sound Off'}
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-rose-500" />
                ) : (
                  <Volume2 className="w-5 h-5 text-emerald-600" />
                )}
              </button>
              <button
                onClick={restartLesson}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                title="Restart Lesson"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Track Bar */}
      <div className="lesson-track w-full relative overflow-visible">
        <div
          className="h-full bg-gradient-to-r from-teal-400 via-emerald-500 to-teal-600 transition-all duration-200 rounded-r-full"
          style={{ width: `${progressPercent}%` }}
        />
        {/* Animated mascot avatar running on top of track */}
        <div
          className="progress-mascot absolute -top-3 transition-all duration-200 pointer-events-none transform -translate-x-1/2 flex items-center justify-center text-lg filter drop-shadow-sm"
          style={{ left: `${Math.min(97, Math.max(3, progressPercent))}%` }}
        >
          {studentProfile.avatar}
        </div>
      </div>

      {/* Main Typing Playfield */}
      <div className="lesson-workspace">
        {/* Kid Teacher Tip Card */}
        <div className="lesson-tip rounded-2xl p-3 sm:px-4 flex items-center justify-between gap-3 text-xs sm:text-sm text-amber-900 shadow-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">💡</span>
            <div>
              <span className="font-bold mr-1">Coach Tip:</span>
              <span>{lesson.tips}</span>
            </div>
          </div>
          {combo >= 15 && (
            <div className="shrink-0 flex items-center gap-1 font-bold text-orange-600 bg-white/80 px-2.5 py-1 rounded-full text-xs shadow-xs animate-pulse">
              <span>Super Streak! x{combo}</span>
            </div>
          )}
        </div>

        <div className="lesson-lab">
        {/* Fixed-size practice canvas automatically advances its text page */}
        <div className="lesson-copy relative overflow-hidden">
          <div className="lesson-copy-heading"><span>TYPE THE HIGHLIGHTED KEY</span><span>PAGE {currentPage} / {pageCount}</span></div>
          {/* Subtle background watermark */}
          <div className="lesson-watermark absolute right-4 bottom-2 text-slate-100 font-black text-6xl select-none pointer-events-none">
            {lesson.gradeLevel}
          </div>

          {/* Active Mistake Red Alert Banner */}
          {mistakeIndex === typedIndex && (
            <div className="lesson-error p-2 bg-red-500 text-white rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-bold shadow-lg animate-wiggle">
              <div className="flex items-center gap-2">
                <span className="text-xl">⚠️</span>
                <span>
                  Mistake! You pressed <kbd className="px-2 py-0.5 bg-white text-red-600 rounded-md font-mono font-black">{wrongKeyTyped === ' ' ? 'SPACE' : wrongKeyTyped}</kbd>. Press <kbd className="px-2 py-0.5 bg-amber-300 text-slate-900 rounded-md font-mono font-black">Backspace ⌫</kbd> to erase, or press <kbd className="px-2 py-0.5 bg-white text-emerald-700 rounded-md font-mono font-black">{currentTargetChar === ' ' ? 'SPACE' : currentTargetChar}</kbd> to fix!
                </span>
              </div>
              <button
                onClick={handleBackspaceClick}
                className="px-3.5 py-1.5 bg-white hover:bg-slate-100 text-red-600 rounded-xl font-black text-xs flex items-center gap-1.5 shadow-xs transition-transform transform active:scale-95 cursor-pointer"
              >
                <span>⌫ Erase with Backspace</span>
              </button>
            </div>
          )}

          {/* Character-by-character filled stream */}
          <div ref={textWindowRef} className="lesson-text-window" aria-label="Current typing practice text">
            <span className="lesson-char-measure" ref={charMeasureRef} aria-hidden="true">m</span>
            {visibleText.split('').map((char, localIndex) => {
              const index=pageStart+localIndex;
              const isTyped = index < typedIndex;
              const isCurrent = index === typedIndex;
              const isError = index === mistakeIndex;
              const hadMistake = mistakeHistory.includes(index);

              let charStyle = 'text-slate-400 bg-slate-100/70 border-b-2 border-slate-200';
              if (isTyped) {
                if (hadMistake) {
                  // Typed with previous mistake: soft red fill
                  charStyle = 'text-rose-950 bg-rose-100 border-b-2 border-rose-400 font-bold';
                } else {
                  // Typed correctly: clean green fill
                  charStyle = 'text-emerald-950 bg-emerald-100 border-b-2 border-emerald-500 font-bold';
                }
              } else if (isCurrent) {
                if (isError) {
                  // ACTIVE MISTAKE: SOLID VIBRANT RED FILL!
                  charStyle = 'bg-red-500 text-white font-black ring-4 ring-red-300 shadow-md animate-wiggle border-b-2 border-red-700 z-10 scale-105';
                } else {
                  // Current target waiting for input
                  charStyle = 'bg-teal-200 text-slate-900 font-black ring-4 ring-teal-100 shadow-xs border-b-4 border-teal-500 animate-pulse z-10';
                }
              }

              return (
                <span
                  key={index}
                  className={`lesson-char transition-all duration-75 ${charStyle}`}
                >
                  {char === ' ' ? (isCurrent ? '␣' : '\u00A0') : char}
                </span>
              );
            })}
          </div>

          {/* Instruction prompt below text */}
          <div className="lesson-copy-footer">
            <span>
              {typedIndex === 0
                ? '👉 Start typing on your keyboard to fill each letter!'
                : `Filled ${typedIndex} of ${text.length} characters (use ⌫ Backspace to fix any mistakes)`}
            </span>
            <div className="flex items-center gap-3">
              {(typedIndex > 0 || mistakeIndex !== null) && (
                <button
                  onClick={handleBackspaceClick}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 transition-colors"
                  title="Erase or step back"
                >
                  <span>⌫ Backspace</span>
                </button>
              )}
              <span className="font-semibold text-sky-600">
                {progressPercent}% Complete
              </span>
            </div>
          </div>
        </div>

        {/* Compact hand guide sits alongside the full typing canvas on desktop. */}
          <HandsGuide activeFinger={currentFinger} targetKey={currentTargetChar} />
        </div>
        {/* Keyboard is permanently anchored to the bottom of the workspace. */}
          <InteractiveKeyboard
            targetKey={currentTargetChar}
            lastPressedKey={lastPressedKey}
            isMistake={isLastMistake}
            activeFinger={currentFinger}
            onBackspaceClick={handleBackspaceClick}
          />
      </div>

      {/* Completion Modal Celebration */}
      {isCompleted && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="lesson-completion bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 text-center">
            {/* Mascot & Stars */}
            <div className="text-5xl sm:text-6xl mb-2">{studentProfile.avatar}</div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
              Lesson Complete!
            </h3>
            <p className="text-sm text-slate-500 mt-1">Awesome job, typing superstar!</p>

            {/* Stars row */}
            <div className="flex items-center justify-center gap-3 my-4">
              {[1, 2, 3].map((starNum) => (
                <div
                  key={starNum}
                  className={`text-4xl sm:text-5xl transition-all duration-300 ${
                    starNum <= stars
                      ? 'scale-110 drop-shadow-md text-amber-400'
                      : 'text-slate-200'
                  }`}
                >
                  ★
                </div>
              ))}
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-3 gap-2 my-4 bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">Speed</span>
                <span className="text-xl font-black text-sky-600 font-mono">{wpm} WPM</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">Accuracy</span>
                <span className="text-xl font-black text-emerald-600 font-mono">
                  {accuracy}%
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-bold text-slate-400">Mistakes</span>
                <span className="text-xl font-black text-amber-600 font-mono">
                  {totalMistakes}
                </span>
              </div>
            </div>

            {/* New Badges notice if any */}
            {newBadges.length > 0 && (
              <div className="bg-amber-100 border border-amber-300 rounded-xl p-2.5 mb-4 text-xs font-bold text-amber-900 flex items-center justify-center gap-2">
                <Award className="w-4 h-4 text-amber-600" />
                <span>New Badge Unlocked: {newBadges.join(', ')}!</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-2 mt-4">
              {nextLesson && (
                <button
                  onClick={() => onSelectLesson(nextLesson)}
                  className="flex-1 py-3 px-4 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold shadow-md shadow-amber-300/50 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
                >
                  <span>Next Lesson</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={restartLesson}
                className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
              <button
                onClick={onBackToCurriculum}
                className="py-3 px-4 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Curriculum</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
