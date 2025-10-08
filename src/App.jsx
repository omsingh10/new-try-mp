import React, { useState, useEffect, useMemo } from 'react';
import ModuleCard from './components/ModuleCard';
import AccessibilityPanel from './components/AccessibilityPanel';
import AssessmentTest from './components/AssessmentTest';
import SpellingWorld from './components/SpellingWorld';
import Flashcards from './components/Flashcards';
import VRPlayground from './components/VRPlayground';
import StoryMode from './components/StoryMode';
import Sidebar from './components/Sidebar';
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
  const [assessmentProgress, setAssessmentProgress] = useState(35); // mock progress percentage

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

  const Dashboard = () => {
    return (
      <div className="relative z-10 w-full h-full overflow-y-auto px-6 pt-10 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg flex items-center justify-center">
                <icons.robot className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-violet-500 bg-clip-text text-transparent mb-2">Welcome</h1>
            <h2 className="text-2xl font-semibold text-blue-400 mb-3">Dyslexia Support</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">Interactive learning tools designed to help with reading, spelling, and language skills</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {modules.map((module) => (
              <ModuleCard
                key={module.id}
                {...module}
                progress={module.key === 'assessment' ? assessmentProgress : undefined}
                onClick={() => handleModuleClick(module.key)}
              />
            ))}
          </div>
          <div className="mt-12 max-w-3xl mx-auto bg-[#12171f] dark:bg-[#141a22] border border-gray-800/50 rounded-2xl p-6 text-center shadow-inner">
            <h3 className="font-semibold text-lg mb-2 flex items-center justify-center gap-2 text-amber-300">
              <span>🌟</span> Keep Learning!
            </h3>
            <p className="text-sm text-gray-400">Every step forward is progress. You&apos;re doing great! Pick an activity and continue your journey.</p>
          </div>
        </div>
      </div>
    );
  };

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

  const isDark = settings.theme === 'dark';
  return (
    <div className={`w-full min-h-screen flex font-lexend transition-colors duration-300 ${isDark ? 'bg-[#0b0f14] text-gray-100' : 'bg-white text-gray-800'}`}> 
      <Sidebar
        current={currentView === 'dashboard' ? 'dashboard' : currentView}
        onSelect={(key) => {
          if (key === 'dashboard') setCurrentView('dashboard');
          else if (['assessment','spelling','flashcards','vr','story'].includes(key)) setCurrentView(key);
          else console.log('Not yet implemented:', key);
        }}
        theme={settings.theme}
        toggleTheme={() => setSettings(s => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }))}
      />
      <div className="flex-1 relative">
        {/* Settings button floating */}
        <button
          onClick={() => setIsPanelOpen(true)}
          className="hidden md:flex items-center gap-2 absolute top-4 right-4 px-4 py-2 rounded-xl bg-gray-800/60 hover:bg-gray-700/70 text-gray-200 text-sm shadow"
        >
          <icons.settings className="w-5 h-5" />
          Settings
        </button>
        {renderView()}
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
    </div>
  );
}

export default App;
