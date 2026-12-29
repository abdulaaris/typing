import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { getStudentProfile } from '../utils/studentStorage';
import { soundFx, SoundTheme } from '../utils/soundEffects';
import {
  Sparkles,
  BookOpen,
  Gamepad2,
  Clock,
  Trophy,
  Volume2,
  VolumeX,
  Star,
  Home,
  SlidersHorizontal,
  HardDrive,
  Check,
  ChevronDown,
  X,
} from 'lucide-react';

interface NavbarProps {
  currentTab: 'home' | 'lessons' | 'games' | 'test' | 'profile';
  onSelectTab: (tab: 'home' | 'lessons' | 'games' | 'test' | 'profile') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, onSelectTab }) => {
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());
  const [soundTheme, setSoundTheme] = useState<SoundTheme>(soundFx.getTheme());
  const [showSoundMenu, setShowSoundMenu] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const soundMenuRef = useRef<HTMLDivElement>(null);
  const profile = getStudentProfile();

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (soundMenuRef.current && !soundMenuRef.current.contains(event.target as Node)) {
        setShowSoundMenu(false);
      }
    };
    if (showSoundMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSoundMenu]);

  const toggleSound = () => {
    setIsMuted(soundFx.toggleMute());
  };

  const handleThemeChange = (theme: SoundTheme) => {
    soundFx.setTheme(theme);
    setSoundTheme(theme);
  };

  const navItems = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'lessons' as const, label: 'Lessons', icon: BookOpen },
    { id: 'games' as const, label: 'Games', icon: Gamepad2 },
    { id: 'test' as const, label: 'Speed Test', icon: Clock },
    { id: 'profile' as const, label: 'Trophies', icon: Trophy },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2.5 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-400 flex items-center justify-center text-xl shadow-md group-hover:scale-105 transition-transform">
            🌱
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-xl text-slate-900 tracking-tight leading-none">
                Typing-iFa
              </span>
              <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                100% Free
              </span>
            </div>
            <span className="text-[11px] font-semibold text-slate-400 block -mt-0.5">
              Elementary Typing
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-500' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Student Card, Google Sign In, & Sound Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 relative">
          {/* Local Save Status Badge */}
          <div
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-[11px] font-semibold"
            title="Your progress is saved directly in your browser's local storage"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Local Browser Save</span>
          </div>

          {/* Google Sign-in (Coming Soon) */}
          <button
            onClick={() => setShowSignInModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all shadow-xs"
          >
            {/* Google G Logo SVG */}
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span className="hidden sm:inline">Google Sign In</span>
            <span className="text-[9px] uppercase px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700 font-extrabold tracking-wide">
              Soon
            </span>
          </button>

          {/* Sound Controls Popover Toggle */}
          <div className="relative" ref={soundMenuRef}>
            <button
              onClick={() => setShowSoundMenu(!showSoundMenu)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all shadow-xs ${
                showSoundMenu
                  ? 'bg-amber-50 border-amber-300 text-amber-900 ring-2 ring-amber-200'
                  : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
              }`}
              title="Sound Settings"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-rose-500 shrink-0" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              <span className="hidden sm:inline">
                {soundTheme === 'typing-com'
                  ? 'Mechanical'
                  : soundTheme === 'typewriter'
                  ? 'Typewriter'
                  : soundTheme === 'laptop'
                  ? 'Soft keys'
                  : 'Bubble'}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                  showSoundMenu ? 'rotate-180 text-amber-600' : ''
                }`}
              />
            </button>

            {/* Sound Dropdown Menu */}
            {showSoundMenu && (
              <div className="absolute right-0 top-full mt-2 w-72 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-4 z-50 transition-all origin-top-right">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-black text-slate-900 font-display">Audio Feedback</span>
                    <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.5 rounded">
                      Realistic
                    </span>
                  </div>
                  <button
                    onClick={toggleSound}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                      isMuted
                        ? 'bg-rose-100 text-rose-700 hover:bg-rose-200'
                        : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                    }`}
                  >
                    {isMuted ? 'Muted 🔇' : 'Sound ON 🔊'}
                  </button>
                </div>

                <div className="space-y-1.5 mb-3">
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider block px-1">
                    Keyboard Sound Theme
                  </span>
                  {[
                    { id: 'typing-com' as const, name: 'Real Mechanical', tag: 'Recorded' },
                    { id: 'typewriter' as const, name: 'Vintage Typewriter', tag: 'Clack' },
                    { id: 'laptop' as const, name: 'Soft Keyboard', tag: 'Quiet' },
                    { id: 'bubble' as const, name: 'Playful Bubble Pop', tag: 'Fun' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleThemeChange(t.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all text-left ${
                        soundTheme === t.id
                          ? 'bg-amber-100 text-amber-950 border border-amber-300 shadow-xs'
                          : 'text-slate-700 hover:bg-slate-100 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {soundTheme === t.id ? (
                          <Check className="w-3.5 h-3.5 text-amber-700 stroke-[3]" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-slate-300"></span>
                        )}
                        <span>{t.name}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono uppercase bg-white/70 px-1.5 py-0.5 rounded">
                        {t.tag}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Instant Audio Tester Buttons */}
                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-extrabold text-slate-400 tracking-wider block px-1 mb-2">
                    Test Live Sounds
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => soundFx.playCorrectKey(0, false)}
                      className="py-2 px-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors text-center shadow-xs"
                    >
                      Click ⌨️
                    </button>
                    <button
                      onClick={() => soundFx.playErrorKey()}
                      className="py-2 px-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl text-xs font-bold transition-colors text-center border border-rose-200 shadow-xs"
                    >
                      Error Buzzer ⚡
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-[10px] text-slate-500 leading-relaxed">
                  Keyboard sounds from <a href="https://mechvibes.com" target="_blank" rel="noopener noreferrer" className="underline">Mechvibes</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY 4.0</a> · edited recordings.
                </p>
              </div>
            )}
          </div>

          {/* Student Profile / Star Capsule */}
          <div
            onClick={() => onSelectTab('profile')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-amber-50 border border-amber-200/80 cursor-pointer hover:bg-amber-100/70 transition-colors shadow-xs"
          >
            <span className="text-xl leading-none">{profile.avatar}</span>
            <div className="hidden sm:block text-left leading-none">
              <span className="text-xs font-bold text-slate-800 block">{profile.name}</span>
              <div className="flex items-center gap-1 mt-0.5">
                <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                <span className="text-[11px] font-black text-amber-700 font-mono">
                  {profile.totalStars}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden border-t border-slate-200 bg-white/95 px-2 py-1.5 flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-bold ${
                isActive ? 'text-amber-500' : 'text-slate-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Google Sign-In Coming Soon Modal via Portal */}
      {showSignInModal &&
        createPortal(
          <div
            onClick={() => setShowSignInModal(false)}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-6 sm:p-7 max-w-sm sm:max-w-md w-full shadow-2xl border border-slate-100 text-center relative max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowSignInModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Google Icon Badge */}
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-3 text-3xl shadow-xs">
                <svg className="w-7 h-7" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
              </div>

              <div className="inline-block px-3 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-black uppercase tracking-wider mb-2">
                Coming Soon 🚀
              </div>

              <h3 className="text-xl font-black text-slate-900 font-display">
                Google Cloud Sync
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                Google Sign-In is currently in development!
              </p>

              <div className="my-4 p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 text-left">
                <div className="flex items-start gap-2.5">
                  <span className="text-emerald-600 text-lg leading-none shrink-0 mt-0.5">💾</span>
                  <div className="text-xs text-emerald-900 leading-relaxed">
                    <strong className="block font-bold mb-0.5">Your progress is 100% safe!</strong>
                    All lessons, high scores, accuracy, and trophy medals are automatically saved right here in your browser's local storage.
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowSignInModal(false)}
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-black text-sm transition-all shadow-xs"
              >
                Got it, keep practicing! ✨
              </button>
            </div>
          </div>,
          document.body
        )}
    </header>
  );
};
