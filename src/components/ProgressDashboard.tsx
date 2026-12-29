import React, { useState } from 'react';
import {
  getStudentProfile,
  saveStudentProfile,
  ALL_BADGES,
  AVATAR_OPTIONS,
  StudentProfile,
} from '../utils/studentStorage';
import { CURRICULUM_UNITS } from '../data/lessonsData';
import { soundFx } from '../utils/soundEffects';
import { Trophy, Star, Zap, Award, CheckCircle2, RotateCcw, Volume2, Sparkles } from 'lucide-react';

export const ProgressDashboard: React.FC<{ onStartLesson: (lessonId: string) => void }> = ({
  onStartLesson,
}) => {
  const [profile, setProfile] = useState<StudentProfile>(getStudentProfile());
  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [gradeInput, setGradeInput] = useState(profile.grade);

  const handleSaveProfile = () => {
    const updated = {
      ...profile,
      name: nameInput.trim() || 'Young Typer',
      grade: gradeInput,
    };
    saveStudentProfile(updated);
    setProfile(updated);
    setIsEditing(false);
    soundFx.playCorrectKey(5);
  };

  const handleSelectAvatar = (emoji: string) => {
    const updated = { ...profile, avatar: emoji };
    saveStudentProfile(updated);
    setProfile(updated);
    soundFx.playCorrectKey(3);
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset your practice stats and start fresh?')) {
      localStorage.removeItem('keysprout_student_profile_v2');
      localStorage.removeItem('keysprout_student_profile_v1');
      const fresh = getStudentProfile();
      setProfile(fresh);
      setNameInput(fresh.name);
      setGradeInput(fresh.grade);
      soundFx.playErrorKey();
    }
  };

  const totalLessonsCount = CURRICULUM_UNITS.reduce(
    (acc, u) => acc + u.lessons.length,
    0
  );
  const completedCount = Object.keys(profile.completedLessons).length;

  return (
    <div className="academy-page progress-page">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="academy-banner relative overflow-hidden"><span className="text-xs font-bold uppercase tracking-[.15em] text-white/80">YOUR LEARNING JOURNEY</span><h1 className="mt-2 font-display font-bold">Your progress.</h1><p className="mt-2">See your milestones, accuracy, best scores and achievements. All saved on this device.</p></div>
        {/* Profile Hero Card */}
        <div className="profile-panel bg-white p-6 sm:p-8 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              {/* Avatar circle */}
              <div className="relative group">
                <div className="w-24 h-24 rounded-3xl bg-amber-100 border-4 border-amber-300 flex items-center justify-center text-5xl shadow-md transition-transform group-hover:scale-105">
                  {profile.avatar}
                </div>
              </div>

              <div>
                {isEditing ? (
                  <div className="flex flex-col sm:flex-row items-center gap-2">
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-slate-300 font-bold text-slate-800 text-lg outline-none focus:ring-2 focus:ring-amber-400"
                      placeholder="Student Name"
                    />
                    <select
                      value={gradeInput}
                      onChange={(e) => setGradeInput(e.target.value)}
                      className="px-3 py-1.5 rounded-xl border border-slate-300 font-bold text-slate-800 text-sm outline-none focus:ring-2 focus:ring-amber-400"
                    >
                      <option value="Kindergarten">Kindergarten</option>
                      <option value="Grade 1">Grade 1</option>
                      <option value="Grade 2">Grade 2</option>
                      <option value="Grade 3">Grade 3</option>
                      <option value="Grade 4">Grade 4</option>
                      <option value="Grade 5">Grade 5</option>
                    </select>
                    <button
                      onClick={handleSaveProfile}
                      className="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-xs"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                        {profile.name}
                      </h2>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="text-xs font-bold text-sky-600 hover:text-sky-700 bg-sky-50 px-2.5 py-1 rounded-lg"
                      >
                        Edit Profile
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-slate-500 mt-0.5">
                      {profile.grade} · Elementary Keyboard Adventurer
                    </p>
                  </div>
                )}

                {/* Avatar Chooser Chips */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 justify-center sm:justify-start">
                  <span className="text-[11px] font-bold text-slate-400 mr-1">
                    Mascot:
                  </span>
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av.id}
                      onClick={() => handleSelectAvatar(av.emoji)}
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-lg transition-transform ${
                        profile.avatar === av.emoji
                          ? 'bg-amber-300 ring-2 ring-amber-400 scale-110 shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200 hover:scale-105'
                      }`}
                      title={av.label}
                    >
                      {av.emoji}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
              <div className="bg-amber-50 border border-amber-200/80 p-3.5 rounded-2xl text-center">
                <div className="flex items-center justify-center gap-1 text-amber-500 mb-0.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                  <span className="text-[10px] font-black uppercase text-amber-800">Stars</span>
                </div>
                <span className="text-2xl font-black text-amber-600 font-mono">
                  {profile.totalStars}
                </span>
              </div>

              <div className="bg-sky-50 border border-sky-200/80 p-3.5 rounded-2xl text-center">
                <div className="flex items-center justify-center gap-1 text-sky-500 mb-0.5">
                  <Zap className="w-4 h-4 text-sky-500" />
                  <span className="text-[10px] font-black uppercase text-sky-800">Top Speed</span>
                </div>
                <span className="text-2xl font-black text-sky-600 font-mono">
                  {profile.highestWpm} <span className="text-xs">WPM</span>
                </span>
              </div>

              <div className="bg-emerald-50 border border-emerald-200/80 p-3.5 rounded-2xl text-center">
                <div className="flex items-center justify-center gap-1 text-emerald-500 mb-0.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] font-black uppercase text-emerald-800">Lessons</span>
                </div>
                <span className="text-2xl font-black text-emerald-600 font-mono">
                  {completedCount}/{totalLessonsCount}
                </span>
              </div>

              <div className="bg-purple-50 border border-purple-200/80 p-3.5 rounded-2xl text-center">
                <div className="flex items-center justify-center gap-1 text-purple-500 mb-0.5">
                  <Award className="w-4 h-4 text-purple-500" />
                  <span className="text-[10px] font-black uppercase text-purple-800">Words</span>
                </div>
                <span className="text-2xl font-black text-purple-600 font-mono">
                  {profile.totalWordsTyped}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Local Storage & Cloud Sync Status Banner */}
        <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-sky-50 rounded-2xl p-4 sm:p-5 border border-emerald-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-xl shrink-0">
              💾
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-black text-slate-800">
                  Saved Automatically in this Browser
                </h4>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Every keystroke, star, accuracy stat, and badge is preserved locally on this device. No login required!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 text-xs font-bold text-slate-700">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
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
              <span>Google Sign-In</span>
              <span className="text-[10px] uppercase font-extrabold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">
                Coming Soon
              </span>
            </div>
          </div>
        </div>

        {/* Badges & Trophy Hall */}
        <div className="profile-panel bg-white p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Trophy className="w-6 h-6 text-amber-500" />
              <div>
                <h3 className="text-xl font-black text-slate-900 leading-tight">
                  Trophy & Badge Showcase
                </h3>
                <p className="text-xs text-slate-500">
                  Earn medals by practicing regularly, speeding up, and avoiding mistakes!
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
              {profile.unlockedBadges.length} of {ALL_BADGES.length} Unlocked
            </span>
          </div>

          {profile.unlockedBadges.length === 0 && (
            <div className="mb-6 p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🌱</span>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-amber-900">
                    Your trophy room is ready to bloom!
                  </h4>
                  <p className="text-[11px] text-amber-700">
                    Complete your first typing lesson or pop balloons to unlock your very first shiny badges.
                  </p>
                </div>
              </div>
              <button
                onClick={() => onStartLesson('u1-l1')}
                className="shrink-0 px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs shadow-xs transition-transform active:scale-95"
              >
                Start First Lesson →
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {ALL_BADGES.map((badge) => {
              const isUnlocked = profile.unlockedBadges.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  className={`p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                    isUnlocked
                      ? 'bg-gradient-to-br from-amber-50/60 to-white border-amber-300 shadow-xs'
                      : 'bg-slate-50/60 border-slate-200 opacity-60'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-xs ${
                      isUnlocked
                        ? 'bg-amber-100 border-2 border-amber-300'
                        : 'bg-slate-200 grayscale'
                    }`}
                  >
                    {badge.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4
                        className={`text-sm font-bold ${
                          isUnlocked ? 'text-slate-900' : 'text-slate-500'
                        }`}
                      >
                        {badge.title}
                      </h4>
                      {isUnlocked && (
                        <span className="text-amber-500 text-xs">★</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                      {badge.description}
                    </p>
                    <span
                      className={`inline-block mt-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        isUnlocked
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isUnlocked ? 'Earned' : 'Locked'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Curriculum Progress Units */}
        <div className="space-y-4">
          <h3 className="text-xl font-black text-slate-900">
            Curriculum Unit Progress
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CURRICULUM_UNITS.map((unit) => {
              const unitLessons = unit.lessons;
              const unitCompleted = unitLessons.filter(
                (l) => profile.completedLessons[l.id]
              ).length;
              const unitStars = unitLessons.reduce(
                (acc, l) => acc + (profile.completedLessons[l.id]?.stars || 0),
                0
              );

              return (
                <div
                  key={unit.id}
                  className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl">{unit.icon}</span>
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
                        {unitStars}/{unitLessons.length * 3} Stars
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-base">{unit.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{unit.subtitle}</p>
                  </div>

                  {/* Lesson pills */}
                  <div className="space-y-1.5">
                    {unitLessons.map((les) => {
                      const completed = profile.completedLessons[les.id];
                      return (
                        <div
                          key={les.id}
                          onClick={() => onStartLesson(les.id)}
                          className="flex items-center justify-between p-2 rounded-xl bg-slate-50 hover:bg-amber-50 cursor-pointer transition-colors text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-2 h-2 rounded-full ${
                                completed ? 'bg-emerald-500' : 'bg-slate-300'
                              }`}
                            />
                            <span className="font-semibold text-slate-700">
                              {les.title}
                            </span>
                          </div>
                          {completed ? (
                            <div className="flex items-center gap-1 text-amber-400 font-bold">
                              <span>{'★'.repeat(completed.stars)}</span>
                              <span className="text-slate-400 font-mono text-[10px]">
                                ({completed.bestWpm} WPM)
                              </span>
                            </div>
                          ) : (
                            <span className="text-sky-600 font-bold">Start →</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sound Studio & Reset Utility */}
        <div className="profile-panel bg-white p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-amber-500" />
              <div>
                <h4 className="font-bold text-slate-900 text-sm">Typing Audio Studio</h4>
                <p className="text-xs text-slate-500">Real mechanical key recordings, a distinct spacebar sound, and error feedback.</p>
              </div>
            </div>
            <button
              onClick={handleResetData}
              className="flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700 font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Profile Stats</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-slate-700">Audio Theme:</span>
              {[
                { id: 'typing-com' as const, label: 'Real Mechanical' },
                { id: 'typewriter' as const, label: 'Vintage Typewriter' },
                { id: 'laptop' as const, label: 'Soft Keyboard' },
                { id: 'bubble' as const, label: 'Playful Bubble' },
              ].map((th) => (
                <button
                  key={th.id}
                  onClick={() => soundFx.setTheme(th.id)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition-all ${
                    soundFx.getTheme() === th.id
                      ? 'bg-teal-700 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {th.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => soundFx.playCorrectKey(0, false)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold text-slate-800"
              >
                Key Click ⌨️
              </button>
              <button
                onClick={() => soundFx.playCorrectKey(0, true)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold text-slate-800"
              >
                Spacebar ␣
              </button>
              <button
                onClick={() => soundFx.playErrorKey()}
                className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-xl font-bold"
              >
                Typing.com Error Buzzer ⚡
              </button>
              <button
                onClick={() => soundFx.playVictoryFanfare()}
                className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-xl font-bold"
              >
                Fanfare 🎉
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
