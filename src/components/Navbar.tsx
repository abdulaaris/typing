import React, { useState } from 'react';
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
} from 'lucide-react';

interface NavbarProps {
  currentTab: 'home' | 'lessons' | 'games' | 'test' | 'profile';
  onSelectTab: (tab: 'home' | 'lessons' | 'games' | 'test' | 'profile') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, onSelectTab }) => {
  const [isMuted, setIsMuted] = useState(soundFx.getIsMuted());
  const [soundTheme, setSoundTheme] = useState<SoundTheme>(soundFx.getTheme());
  const [showSoundMenu, setShowSoundMenu] = useState(false);
  const profile = getStudentProfile();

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

        {/* Right Student Card & Sound Toggle */}
        <div className="flex items-center gap-2.5 relative">
          {/* Sound Controls Popover Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowSoundMenu(!showSoundMenu)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold transition-colors"
              title="Sound Settings"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-rose-500" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-600" />
              )}
              <span className="hidden sm:inline">
                {soundTheme === 'typing-com'
                  ? 'Typing.com Sound'
                  : soundTheme === 'typewriter'
                  ? 'Typewriter'
                  : soundTheme === 'laptop'
                  ? 'Laptop'
                  : 'Bubble'}
              </span>
            </button>

            {/* Sound Dropdown Menu */}
            {showSoundMenu && (
              <div className="absolute right-0 top-11 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 p-3 z-50 animate-cute-bounce">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                  <span className="text-xs font-black text-slate-800">Realistic Audio</span>
                  <button
                    onClick={toggleSound}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                      isMuted ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {isMuted ? 'Muted' : 'Sound ON'}
                  </button>
                </div>

                <div className="space-y-1 text-xs">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block px-1">
                    Keyboard Sound Theme
                  </span>
                  {[
                    { id: 'typing-com' as const, name: 'Typing.com Mechanical', tag: 'Signature' },
                    { id: 'typewriter' as const, name: 'Vintage Typewriter', tag: 'Clack' },
                    { id: 'laptop' as const, name: 'Modern Laptop', tag: 'Chiclet' },
                    { id: 'bubble' as const, name: 'Playful Bubble Pop', tag: 'Fun' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => handleThemeChange(t.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl font-semibold transition-colors ${
                        soundTheme === t.id
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <span>{t.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{t.tag}</span>
                    </button>
                  ))}
                </div>

                {/* Instant Audio Tester Buttons */}
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1.5">
                  <button
                    onClick={() => soundFx.playCorrectKey(0, false)}
                    className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[11px] font-bold"
                  >
                    Test Click ⌨️
                  </button>
                  <button
                    onClick={() => soundFx.playErrorKey()}
                    className="flex-1 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg text-[11px] font-bold"
                  >
                    Test Error ⚡
                  </button>
                </div>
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
    </header>
  );
};
