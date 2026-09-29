import React from 'react';
import { CURRICULUM_UNITS, Lesson } from '../data/lessonsData';
import { getStudentProfile } from '../utils/studentStorage';
import { Star, Play, CheckCircle2, Lock } from 'lucide-react';

interface CurriculumViewProps {
  onSelectLesson: (lesson: Lesson) => void;
}

export const CurriculumView: React.FC<CurriculumViewProps> = ({ onSelectLesson }) => {
  const profile = getStudentProfile();

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Banner */}
        <div className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 rounded-3xl p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-xl">
            <span className="text-xs font-black uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full inline-block mb-3">
              Kindergarten to 5th Grade Curriculum
            </span>
            <h1 className="text-2xl sm:text-4xl font-black leading-tight font-display">
              Elementary Typing Adventures
            </h1>
            <p className="text-sm sm:text-base opacity-95 mt-2 font-medium">
              Start with the bumpy home row keys, master top and bottom reaches, and type
              exciting space stories!
            </p>
          </div>
          <div className="absolute right-6 -bottom-4 text-7xl sm:text-9xl opacity-20 pointer-events-none select-none">
            ⌨️
          </div>
        </div>

        {/* Units List */}
        <div className="space-y-8">
          {CURRICULUM_UNITS.map((unit, unitIdx) => (
            <div
              key={unit.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md"
            >
              {/* Unit Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-3xl shadow-xs">
                    {unit.icon}
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                      {unit.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">{unit.subtitle}</p>
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-400">
                  {unit.lessons.length} Interactive Lessons
                </div>
              </div>

              {/* Lessons Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {unit.lessons.map((lesson, lessonIdx) => {
                  const saved = profile.completedLessons[lesson.id];
                  const isCompleted = !!saved;
                  const starsEarned = saved?.stars || 0;

                  return (
                    <div
                      key={lesson.id}
                      onClick={() => onSelectLesson(lesson)}
                      className={`group relative p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                        isCompleted
                          ? 'border-emerald-200 bg-emerald-50/20 hover:border-emerald-400 hover:shadow-md'
                          : 'border-slate-200 bg-white hover:border-amber-400 hover:shadow-md'
                      }`}
                    >
                      <div>
                        {/* Grade badge and Stars */}
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-[11px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                            {lesson.gradeLevel}
                          </span>
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= starsEarned
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="font-bold text-slate-900 text-base group-hover:text-amber-600 transition-colors">
                          {lesson.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                          {lesson.description}
                        </p>
                      </div>

                      {/* Bottom Info & Play button */}
                      <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                        {isCompleted ? (
                          <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>{saved.bestWpm} WPM</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 font-medium">Not started</span>
                        )}

                        <button className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-400 group-hover:bg-amber-500 text-slate-900 font-bold transition-all shadow-xs group-hover:scale-105">
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>{isCompleted ? 'Retry' : 'Start'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
