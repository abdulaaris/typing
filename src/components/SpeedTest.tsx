import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/soundEffects';
import { getStudentProfile } from '../utils/studentStorage';
import { Clock, RotateCcw, Award, Printer, ArrowLeft, Volume2, VolumeX } from 'lucide-react';

const TEST_PASSAGES = [
  {
    id: 'pass-1',
    title: 'The Secret Treehouse',
    grade: 'Elementary Level',
    text: 'Up in the giant oak tree, Sam found a hidden wooden treehouse. Inside was an old telescope, a wooden chest full of colorful marbles, and a map showing secret trails around the forest. Birds sang cheerful songs from the green leaves above.',
  },
  {
    id: 'pass-2',
    title: 'Dolphin Ocean Safari',
    grade: 'Elementary Level',
    text: 'Dolphins leap high above the sparkling blue waves. They communicate with playful clicks and whistles. Sea turtles swim quietly near coral reefs while schools of bright yellow fish glide through the crystal water.',
  },
  {
    id: 'pass-3',
    title: 'The Great Space Journey',
    grade: 'Elementary Level',
    text: 'Astronauts float weightlessly through the space station. Through the circular window, planet Earth shines like a brilliant blue marble with swirling white clouds. Reaching for the stars requires curiosity and teamwork.',
  },
];

export const SpeedTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [duration, setDuration] = useState<number>(60); // 60s, 120s
  const [passageIndex, setPassageIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());

  const student = getStudentProfile();
  const [studentName, setStudentName] = useState(student.name);

  const passage = TEST_PASSAGES[passageIndex].text;
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const timerRef = useRef<number | null>(null);

  // Timer tick
  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            // Test ended!
            setIsActive(false);
            setIsFinished(true);
            soundFx.playVictoryFanfare();
            confetti({
              particleCount: 100,
              spread: 80,
              origin: { y: 0.6 },
            });
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleStart = () => {
    setTypedText('');
    setTimeLeft(duration);
    setIsActive(true);
    setIsFinished(false);
    setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 100);
  };

  const handleReset = () => {
    setIsActive(false);
    setIsFinished(false);
    setTimeLeft(duration);
    setTypedText('');
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (!isActive && !isFinished) {
      setIsActive(true);
    }
    const val = e.target.value;
    const lastChar = val[val.length - 1];
    const expectedChar = passage[val.length - 1];

    if (val.length < typedText.length) {
      soundFx.playCorrectKey(0, false, 'Backspace');
    } else if (lastChar === expectedChar) {
      const code = /^[a-z]$/i.test(lastChar || '') ? 'Key' + lastChar.toUpperCase() : undefined;
      soundFx.playCorrectKey(0, lastChar === ' ', code);
    } else {
      soundFx.playErrorKey();
    }

    setTypedText(val);

    // If student finished entire passage before time runs out
    if (val.length >= passage.length) {
      setIsActive(false);
      setIsFinished(true);
      soundFx.playVictoryFanfare();
      confetti({ particleCount: 100, spread: 80 });
    }
  };

  // Metrics calculation
  const totalChars = typedText.length;
  let correctChars = 0;
  for (let i = 0; i < totalChars; i++) {
    if (typedText[i] === passage[i]) {
      correctChars++;
    }
  }

  const minutesElapsed = (duration - timeLeft) / 60 || 1 / 60;
  const rawWpm = Math.round(correctChars / 5 / minutesElapsed);
  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 py-6 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Navigation & Controls */}
        <div className="flex items-center justify-between mb-6 print:hidden">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-100 transition-colors shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 text-slate-500" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-500" />
            <h1 className="text-xl font-black text-slate-900">
              Elementary Typing Speed Test
            </h1>
          </div>
          <button
            onClick={() => setIsMuted(soundFx.toggleMute())}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 bg-white border border-slate-200 shadow-xs"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-rose-500" />
            ) : (
              <Volume2 className="w-5 h-5 text-emerald-600" />
            )}
          </button>
        </div>

        {/* Test Setup Card (hidden when test is finished) */}
        {!isFinished && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md mb-6 print:hidden">
            {/* Options Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
              {/* Duration selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase">
                  Duration:
                </span>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  {[60, 120].map((sec) => (
                    <button
                      key={sec}
                      disabled={isActive}
                      onClick={() => {
                        setDuration(sec);
                        setTimeLeft(sec);
                      }}
                      className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                        duration === sec
                          ? 'bg-amber-400 text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {sec / 60} Minute{sec > 60 ? 's' : ''}
                    </button>
                  ))}
                </div>
              </div>

              {/* Story selector */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500 uppercase">
                  Story:
                </span>
                <select
                  disabled={isActive}
                  value={passageIndex}
                  onChange={(e) => {
                    setPassageIndex(Number(e.target.value));
                    handleReset();
                  }}
                  className="px-3 py-1.5 text-xs font-bold rounded-xl border border-slate-300 bg-white text-slate-700 outline-none focus:ring-2 focus:ring-amber-400"
                >
                  {TEST_PASSAGES.map((p, idx) => (
                    <option key={p.id} value={idx}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Live Timer Clock */}
              <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-4 py-1.5 rounded-2xl">
                <Clock className="w-5 h-5 text-amber-500 animate-spin" />
                <span className="font-mono text-xl font-black text-amber-900">
                  {Math.floor(timeLeft / 60)}:
                  {(timeLeft % 60).toString().padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Target Passage Display */}
            <div className="p-4 sm:p-6 bg-slate-50 rounded-2xl border border-slate-200 font-mono text-base sm:text-lg leading-relaxed select-none mb-6">
              {passage.split('').map((char, index) => {
                const typedChar = typedText[index];
                let color = 'text-slate-400';
                if (typedChar !== undefined) {
                  color =
                    typedChar === char
                      ? 'text-emerald-600 font-bold bg-emerald-50'
                      : 'text-rose-600 font-bold bg-rose-100 rounded-sm';
                }
                const isCurrent = index === typedText.length;

                return (
                  <span
                    key={index}
                    className={`${color} ${
                      isCurrent ? 'bg-amber-300 text-slate-900 px-0.5 rounded animate-pulse' : ''
                    }`}
                  >
                    {char}
                  </span>
                );
              })}
            </div>

            {/* Input Box */}
            <div className="relative">
              <textarea
                ref={inputRef}
                value={typedText}
                onChange={handleTextChange}
                placeholder="Click here and start typing to begin the speed test..."
                rows={4}
                className="w-full p-4 rounded-2xl border-2 border-slate-300 font-mono text-base sm:text-lg focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none transition-all resize-none text-slate-800"
              />
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-between mt-4">
              <span className="text-xs text-slate-500">
                Tip: Sit up straight, keep fingers on home row, and type smoothly!
              </span>
              <button
                onClick={handleReset}
                className="flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Test</span>
              </button>
            </div>
          </div>
        )}

        {/* Printable Elementary Certificate Card */}
        {isFinished && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border-8 border-amber-300 shadow-2xl relative overflow-hidden text-center">
              {/* Certificate Inner Border */}
              <div className="border-2 border-dashed border-amber-400 p-6 sm:p-8 rounded-2xl relative">
                {/* Decorative corner stars */}
                <div className="absolute top-2 left-2 text-2xl">⭐</div>
                <div className="absolute top-2 right-2 text-2xl">⭐</div>
                <div className="absolute bottom-2 left-2 text-2xl">⭐</div>
                <div className="absolute bottom-2 right-2 text-2xl">⭐</div>

                <div className="inline-flex p-3 rounded-full bg-amber-100 text-amber-600 mb-3">
                  <Award className="w-12 h-12" />
                </div>

                <h2 className="text-xs uppercase tracking-widest font-extrabold text-amber-600">
                  Typing-iFa Elementary Typing Academy
                </h2>
                <h1 className="text-2xl sm:text-4xl font-black text-slate-900 mt-1 mb-2 font-display">
                  Certificate of Achievement
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 italic max-w-md mx-auto">
                  This certifies that our superstar elementary keyboard adventurer
                </p>

                {/* Editable Student Name */}
                <div className="my-4">
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="text-2xl sm:text-3xl font-black text-center text-sky-600 border-b-2 border-sky-300 focus:outline-none focus:border-amber-400 max-w-xs uppercase bg-transparent"
                    placeholder="Enter Student Name"
                  />
                </div>

                <p className="text-sm text-slate-600 max-w-lg mx-auto">
                  has successfully completed the Official Elementary Speed Assessment with
                  flying colors and stellar keyboard etiquette!
                </p>

                {/* Badge Scorebox */}
                <div className="flex items-center justify-center gap-6 my-6">
                  <div className="bg-sky-50 border border-sky-200 px-5 py-3 rounded-2xl">
                    <span className="text-[10px] font-black uppercase text-sky-500 block">
                      Typing Speed
                    </span>
                    <span className="text-3xl font-black text-sky-600 font-mono">
                      {rawWpm} WPM
                    </span>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 px-5 py-3 rounded-2xl">
                    <span className="text-[10px] font-black uppercase text-emerald-500 block">
                      Accuracy
                    </span>
                    <span className="text-3xl font-black text-emerald-600 font-mono">
                      {accuracy}%
                    </span>
                  </div>
                </div>

                {/* Signature & Date line */}
                <div className="flex justify-between items-end max-w-md mx-auto mt-8 pt-4 border-t border-slate-200 text-xs text-slate-400">
                  <div>
                    <span className="block font-semibold text-slate-600">
                      {new Date().toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                    <span className="text-[10px]">Date Awarded</span>
                  </div>
                  <div>
                    <span className="block font-bold text-amber-500 font-display">
                      Typing-iFa Official
                    </span>
                    <span className="text-[10px]">Academy Instructor</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action buttons below certificate */}
            <div className="flex flex-wrap items-center justify-center gap-3 print:hidden">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold shadow-md shadow-amber-300/50 transition-all transform hover:-translate-y-0.5"
              >
                <Printer className="w-5 h-5" />
                <span>Print Certificate</span>
              </button>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Take Another Test</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
