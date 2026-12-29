/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { CurriculumView } from './components/CurriculumView';
import { LessonPlayer } from './components/LessonPlayer';
import { GamesHub } from './components/GamesHub';
import { SpeedTest } from './components/SpeedTest';
import { ProgressDashboard } from './components/ProgressDashboard';
import { CURRICULUM_UNITS, Lesson, getLessonById } from './data/lessonsData';

export type ActiveTab = 'home' | 'lessons' | 'games' | 'test' | 'profile';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ActiveTab>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  useEffect(() => { window.scrollTo(0, 0); }, [currentTab, activeLesson?.id]);

  // Jump into a lesson
  const handleSelectLesson = (lesson: Lesson) => {
    setActiveLesson(lesson);
  };

  const handleStartFirstLesson = () => {
    const firstLesson = CURRICULUM_UNITS[0].lessons[0];
    setActiveLesson(firstLesson);
  };

  const handleStartLessonById = (lessonId: string) => {
    const found = getLessonById(lessonId);
    if (found) {
      setActiveLesson(found);
    }
  };

  // If in active typing lesson mode, show full-screen immersion player
  if (activeLesson) {
    return (
      <LessonPlayer
        lesson={activeLesson}
        onBackToCurriculum={() => {
          setActiveLesson(null);
          setCurrentTab('lessons');
        }}
        onSelectLesson={(next) => setActiveLesson(next)}
      />
    );
  }

  return (
    <div className="academy-app min-h-screen flex flex-col">
      <Navbar
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          setActiveLesson(null);
        }}
      />

      <main className="flex-1">
        {currentTab === 'home' && (
          <LandingPage
            onStartLesson={handleStartFirstLesson}
            onExploreGames={() => setCurrentTab('games')}
            onTakeSpeedTest={() => setCurrentTab('test')}
            onViewCurriculum={() => setCurrentTab('lessons')}
          />
        )}

        {currentTab === 'lessons' && (
          <CurriculumView onSelectLesson={handleSelectLesson} />
        )}

        {currentTab === 'games' && (
          <GamesHub onBackToLessons={() => setCurrentTab('lessons')} />
        )}

        {currentTab === 'test' && (
          <SpeedTest onBack={() => setCurrentTab('home')} />
        )}

        {currentTab === 'profile' && (
          <ProgressDashboard onStartLesson={handleStartLessonById} />
        )}
      </main>
    </div>
  );
}
