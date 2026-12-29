import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { soundFx } from '../utils/soundEffects';
import { getStudentProfile } from '../utils/studentStorage';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Gamepad2,
  Trophy,
  Volume2,
  VolumeX,
  Star,
  CheckCircle,
  Laptop,
  Heart,
  Smile,
} from 'lucide-react';

interface LandingPageProps {
  onStartLesson: () => void;
  onExploreGames: () => void;
  onTakeSpeedTest: () => void;
  onViewCurriculum: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartLesson,
  onExploreGames,
  onTakeSpeedTest,
  onViewCurriculum,
}) => {
  // Live Mini Hero Typing Sandbox
  const DEMO_SENTENCE = 'f j f j happy kid';
  const [demoTyped, setDemoTyped] = useState('');
  const [demoStreak, setDemoStreak] = useState(0);
  const [isDemoMistake, setIsDemoMistake] = useState(false);
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());
  const demoInputRef = useRef<HTMLInputElement>(null);

  const profile = getStudentProfile();

  const handleDemoKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      soundFx.playCorrectKey(0, false, 'Backspace');
      setIsDemoMistake(false);
      setDemoTyped((prev) => prev.slice(0, -1));
      return;
    }
    if (e.key.length !== 1) return;

    const nextIndex = demoTyped.length;
    if (nextIndex >= DEMO_SENTENCE.length) {
      // Loop or celebrate
      soundFx.playVictoryFanfare();
      confetti({ particleCount: 70, spread: 60 });
      setDemoTyped('');
      setDemoStreak(0);
      return;
    }

    const expected = DEMO_SENTENCE[nextIndex];
    if (e.key === expected) {
      soundFx.playCorrectKey(demoStreak + 1, e.key === ' ', e.code);
      setDemoStreak((s) => s + 1);
      setIsDemoMistake(false);
      setDemoTyped((prev) => prev + e.key);

      if (nextIndex + 1 === DEMO_SENTENCE.length) {
        soundFx.playVictoryFanfare();
        confetti({ particleCount: 80, spread: 70 });
      }
    } else {
      soundFx.playErrorKey();
      setIsDemoMistake(true);
      setDemoStreak(0);
      setTimeout(() => setIsDemoMistake(false), 300);
    }
  };

  const toggleSound = () => {
    setIsMuted(soundFx.toggleMute());
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 bg-gradient-to-b from-sky-100 via-amber-50/50 to-slate-50 border-b border-slate-200/60">
        {/* Playful background decorative bubbles */}
        <div className="absolute top-12 left-10 text-4xl opacity-30 select-none animate-cute-bounce pointer-events-none">
          ⭐
        </div>
        <div className="absolute top-20 right-12 text-5xl opacity-30 select-none animate-cute-bounce pointer-events-none">
          🎈
        </div>
        <div className="absolute bottom-6 left-1/4 text-4xl opacity-25 select-none pointer-events-none">
          🚀
        </div>

        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left Hero Pitch */}
            <div className="max-w-xl text-center lg:text-left space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold shadow-xs">
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-400" />
                <span>100% Free · No Ads · All Premium Features Unlocked</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight font-display">
                Typing is Fun with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500">
                  Typing-iFa!
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed">
                The gamified typing playground designed specifically for elementary students.
                Master the bumpy home row keys, learn with real-time sound effects, and unlock
                space games and printable diplomas!
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 justify-center lg:justify-start">
                <button
                  onClick={onStartLesson}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-black text-base shadow-lg shadow-amber-300/50 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <span>Start Typing Adventure</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={onExploreGames}
                  className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-base border-2 border-slate-200/80 shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Gamepad2 className="w-5 h-5 text-sky-500" />
                  <span>Arcade Games</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center justify-center lg:justify-start gap-4 pt-4 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> No Registration Needed
                </span>
                <span className="text-slate-300">·</span>
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4 text-rose-500" /> Kid-Safe Privacy
                </span>
              </div>
            </div>

            {/* Right: Live Interactive Mini-Typing Simulator */}
            <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 border-4 border-amber-300 shadow-2xl relative">
              {/* Mascot Floating Tag */}
              <div className="absolute -top-6 right-6 bg-slate-900 text-white px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md animate-bounce">
                <span>{profile.avatar}</span>
                <span>Try Typing Right Here!</span>
              </div>

              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <span className="text-xs font-extrabold text-amber-600 uppercase tracking-wider">
                  Live Sound & Error Demo
                </span>
                <button
                  onClick={toggleSound}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4 text-rose-500" />
                      <span>Sound Off</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-emerald-500" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>
              </div>

              {/* Target Text Box */}
              <div
                onClick={() => demoInputRef.current?.focus()}
                className={`p-4 rounded-2xl border-2 transition-all cursor-text mb-4 text-center ${
                  isDemoMistake
                    ? 'border-red-400 bg-red-50 ring-2 ring-red-200'
                    : 'border-slate-200 bg-slate-50 hover:border-amber-400'
                }`}
              >
                {/* Active red warning on mistake */}
                {isDemoMistake && (
                  <div className="text-xs font-black text-red-600 mb-2 animate-wiggle">
                    ⚠️ Mistake! Press the highlighted key instead!
                  </div>
                )}

                <div className="text-2xl sm:text-3xl font-mono font-bold tracking-widest text-slate-800 flex flex-wrap items-center justify-center gap-1">
                  {DEMO_SENTENCE.split('').map((ch, idx) => {
                    const isTyped = idx < demoTyped.length;
                    const isCurrent = idx === demoTyped.length;

                    let charFill = 'text-slate-400 bg-slate-100/70 border-b-2 border-slate-200';
                    if (isTyped) {
                      charFill = 'text-emerald-950 bg-emerald-100 border-b-2 border-emerald-500 font-bold';
                    } else if (isCurrent) {
                      charFill = isDemoMistake
                        ? 'bg-red-500 text-white font-black ring-4 ring-red-300 border-b-2 border-red-700 animate-wiggle scale-105'
                        : 'bg-amber-300 text-slate-900 border-b-2 border-amber-500 animate-pulse ring-2 ring-amber-200';
                    }

                    return (
                      <span
                        key={idx}
                        className={`inline-flex items-center justify-center min-w-[20px] h-8 sm:h-10 px-1 rounded-sm transition-all duration-75 ${charFill}`}
                      >
                        {ch === ' ' ? (isCurrent ? '␣' : '\u00A0') : ch}
                      </span>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Click and press each key on your keyboard to hear the real mechanical click!
                </p>
              </div>

              {/* Hidden real input for keyboard focus */}
              <input
                ref={demoInputRef}
                type="text"
                onKeyDown={handleDemoKey}
                className="opacity-0 absolute w-0 h-0"
                aria-label="Interactive demo typing input"
              />

              {/* Keycaps row visual */}
              <div className="grid grid-cols-4 gap-2 text-center text-xs font-bold">
                <div className="bg-sky-100 border border-sky-300 text-sky-800 p-2 rounded-xl">
                  F (Index)
                </div>
                <div className="bg-sky-100 border border-sky-300 text-sky-800 p-2 rounded-xl">
                  J (Index)
                </div>
                <div className="bg-purple-100 border border-purple-300 text-purple-800 p-2 rounded-xl">
                  Space
                </div>
                <div className="bg-amber-100 border border-amber-300 text-amber-800 p-2 rounded-xl">
                  Streak: {demoStreak} 🔥
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                <button
                  onClick={onStartLesson}
                  className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center justify-center gap-1 mx-auto"
                >
                  <span>Ready for the real lessons? Jump into Unit 1</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Features 100% Free Comparison Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
              Everything Unlocked
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 mt-2 font-display">
              All Premium Features Included For Free
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2">
              Unlike other platforms that charge monthly subscriptions or bombard children with
              distracting ads, Typing-iFa gives you every pro feature with zero paywalls.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-amber-300 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-2xl flex items-center justify-center mb-4">
                  🔊
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Joyful Sound Effects Engine
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Crisp wooden key clicks on correct strikes, a gentle cartoon boop on mistakes,
                  laser zaps, and celebratory trumpet fanfares when finishing lessons!
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle className="w-4 h-4" />
                <span>Web Audio Zero Latency</span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-sky-300 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-2xl flex items-center justify-center mb-4">
                  🖐️
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Interactive Hands & Finger Guide
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Color-coded keyboard zones with live animated hands showing kids exactly which
                  finger to use, plus visual tactile bumps on the F and J anchor keys.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle className="w-4 h-4" />
                <span>Child-Friendly Hand Models</span>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-2xl flex items-center justify-center mb-4">
                  🎮
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Full Arcade Typing Games
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pop floating letter balloons in Balloon Pop Adventure and defend the galaxy
                  with laser typing in Space Word Defender. Motivation through play!
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle className="w-4 h-4" />
                <span>Unlimited Free Play</span>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-purple-300 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-purple-100 text-2xl flex items-center justify-center mb-4">
                  📜
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Printable Official Certificates
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Students earn beautiful full-color typing certificates with their name, WPM, and
                  accuracy percentage, ready to print for the refrigerator or classroom board.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle className="w-4 h-4" />
                <span>One-Click Print Diplomas</span>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-rose-300 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-rose-100 text-2xl flex items-center justify-center mb-4">
                  🦖
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  Badges & Avatar Mascots
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pick your favorite buddy from Dino Typer to Astro Cat, collect shiny stars, and
                  unlock medals like "100% Accuracy Ace" and "Home Row Hero".
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle className="w-4 h-4" />
                <span>Instant Local Save</span>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:border-cyan-300 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-100 text-2xl flex items-center justify-center mb-4">
                  🛡️
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  100% Kid Safe & Ad-Free
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  No popup banners, no video interruptions, no personal email harvesting, and no
                  cookies tracking your children. Safe for school Chromebooks and home tablets.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                <CheckCircle className="w-4 h-4" />
                <span>COPPA & School Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Elementary Grade Paths */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
              Designed For Every Elementary Grade
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Curriculum scaffolded from fundamental finger rests to creative story typing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs text-center space-y-3">
              <span className="text-4xl">🌱</span>
              <h3 className="text-lg font-black text-slate-900">Kindergarten & 1st Grade</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Focus on finger independence, finding F & J bumps, the thumb spacebar bounce,
                and gentle 2-letter combos.
              </p>
              <div className="text-xs font-bold text-amber-600 bg-amber-50 py-1 px-3 rounded-full inline-block">
                Home Row & Single Letters
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs text-center space-y-3">
              <span className="text-4xl">🚀</span>
              <h3 className="text-lg font-black text-slate-900">2nd & 3rd Grade</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Stretching to the top and bottom rows, simple sight words, rhyming pairs, and
                speed sprint challenges up to 20 WPM.
              </p>
              <div className="text-xs font-bold text-sky-600 bg-sky-50 py-1 px-3 rounded-full inline-block">
                Top & Bottom Reaches + Sight Words
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs text-center space-y-3">
              <span className="text-4xl">🏆</span>
              <h3 className="text-lg font-black text-slate-900">4th & 5th Grade</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Capital letters with Shift, punctuation marks, silly science fiction stories, and
                timed official speed assessments.
              </p>
              <div className="text-xs font-bold text-purple-600 bg-purple-50 py-1 px-3 rounded-full inline-block">
                Full Paragraphs & Timed Tests
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Big Action Banner */}
      <section className="py-14 bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-slate-900 text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display">
            Ready to become a typing superstar?
          </h2>
          <p className="text-white/95 text-sm sm:text-base font-medium max-w-xl mx-auto">
            No downloads or registration required. Click start and begin typing in seconds!
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onStartLesson}
              className="px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-base shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              Start Free Lesson 1 🚀
            </button>
            <button
              onClick={onTakeSpeedTest}
              className="px-6 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 font-bold text-base shadow-md transition-all"
            >
              Take 1-Min Speed Test ⏱️
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-bold text-slate-700">
            <span>🌱 Typing-iFa Elementary Typing Academy</span>
            <span className="text-slate-300">·</span>
            <span className="text-emerald-600">100% Free Forever</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onViewCurriculum} className="hover:text-slate-900">
              Curriculum
            </button>
            <button onClick={onExploreGames} className="hover:text-slate-900">
              Games
            </button>
            <button onClick={onTakeSpeedTest} className="hover:text-slate-900">
              Speed Test
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
