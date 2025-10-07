import React, { useState, useEffect, useMemo } from 'react';
import ModuleCard from './components/ModuleCard';
import AccessibilityPanel from './components/AccessibilityPanel';
import AssessmentTest from './components/AssessmentTest';
import SpellingWorld from './components/SpellingWorld';
import Flashcards from './components/Flashcards';
import VRPlayground from './components/VRPlayground';
import StoryMode from './components/StoryMode';
import { icons } from './utils/icons';

function App() {
  const [settings, setSettings] = useState({
    theme: 'light',
    fontSize: 'text-base',
    fontFamily: 'font-lexend'
  });
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  useEffect(() => {
    const body = document.body;
    body.className = '';
    body.classList.add(settings.theme, settings.fontSize, settings.fontFamily);
    
    if (settings.theme === 'dark') {
      body.classList.add('bg-gray-900', 'text-gray-100');
    } else {
      body.classList.add('bg-blue-50', 'text-gray-800');
    }
  }, [settings]);

  const modules = useMemo(() => [
    {
      id: 1,
      key: 'assessment',
      icon: 'assessment',
      title: 'Assessment Test',
      description: 'Find your starting point',
      color: 'bg-gradient-to-br from-blue-500 to-blue-600'
    },
    {
      id: 2,
      key: 'spelling',
      icon: 'spelling',
      title: 'Spelling World',
      description: 'Practice spelling in a fun way',
      color: 'bg-gradient-to-br from-green-500 to-green-600'
    },
    {
      id: 3,
      key: 'flashcards',
      icon: 'flashcards',
      title: 'Flash Cards',
      description: 'Learn with visual cards',
      color: 'bg-gradient-to-br from-purple-500 to-purple-600'
    },
    {
      id: 4,
      key: 'vr',
      icon: 'ar',
      title: 'VR Playground',
      description: 'Explore a world of shapes',
      color: 'bg-gradient-to-br from-red-500 to-red-600'
    },
    {
      id: 5,
      key: 'voice',
      icon: 'voice',
      title: 'Voice Practice',
      description: 'Train your pronunciation',
      color: 'bg-gradient-to-br from-yellow-500 to-yellow-600'
    },
    {
      id: 6,
      key: 'story',
      icon: 'story',
      title: 'Story Mode',
      description: 'Create and hear stories',
      color: 'bg-gradient-to-br from-indigo-500 to-indigo-600'
    },
    {
      id: 7,
      key: 'progress',
      icon: 'progress',
      title: 'My Progress',
      description: 'Track your achievements',
      color: 'bg-gradient-to-br from-pink-500 to-pink-600'
    },
  ], []);

  const handleModuleClick = (moduleKey) => {
    if (['assessment', 'spelling', 'flashcards', 'vr', 'story'].includes(moduleKey)) {
      setCurrentView(moduleKey);
    } else {
      console.log(`Navigating to ${moduleKey}`);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const Dashboard = () => (
    <>
      <header className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white">
            <icons.robot className="w-8 h-8"/>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white tracking-tight">
            Dyslexia <span className="text-blue-500">Sparkle</span>
          </h1>
        </div>
        <button
          onClick={() => setIsPanelOpen(true)}
          className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-all"
        >
          <icons.settings className="w-6 h-6"/>
        </button>
      </header>

      <div className="text-center mb-10">
        <h2 className="text-2xl font-semibold mb-2">Hello, welcome back!</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
          Choose an activity to start learning and have fun. You can do it!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {modules.map((module) => (
          <ModuleCard
            key={module.id}
            {...module}
            onClick={() => handleModuleClick(module.key)}
          />
        ))}
      </div>
    </>
  );

  const renderView = () => {
    switch(currentView) {
      case 'assessment':
        return <AssessmentTest onBack={() => setCurrentView('dashboard')} />;
      case 'spelling':
        return <SpellingWorld onBack={() => setCurrentView('dashboard')} />;
      case 'flashcards':
        return <Flashcards onBack={() => setCurrentView('dashboard')} />;
      case 'vr':
        return <VRPlayground onBack={() => setCurrentView('dashboard')} />;
      case 'story':
        return <StoryMode onBack={() => setCurrentView('dashboard')} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <div className="min-h-screen w-full transition-colors duration-300 font-sans">
        {currentView !== 'vr' && (
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute -bottom-32 -left-20 w-80 h-80 bg-blue-200 dark:bg-blue-900 rounded-full opacity-50 animate-pulse"></div>
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-purple-200 dark:bg-purple-900 rounded-full opacity-50 animate-pulse animation-delay-3000"></div>
          </div>
        )}

        <main className="relative z-10 p-4 sm:p-6 md:p-8 flex items-center justify-center min-h-screen">
          {renderView()}
        </main>
      </div>

      <AccessibilityPanel
        settings={settings}
        setSettings={setSettings}
        isOpen={isPanelOpen}
        setIsOpen={setIsPanelOpen}
      />

      {showConfetti && (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 bg-blue-500 rounded-full animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                backgroundColor: ['#10b981', '#3b82f6', '#8b5cf6', '#ec4899'][Math.floor(Math.random() * 4)],
              }}
            ></div>
          ))}
        </div>
      )}
    </>
  );
}

export default App;
