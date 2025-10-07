import React from 'react';
import { icons } from '../utils/icons';

const AccessibilityPanel = ({ settings, setSettings, isOpen, setIsOpen }) => {
  const { theme, fontSize, fontFamily } = settings;

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsOpen(false)}>
      <div
        className="fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-gray-800 shadow-2xl z-50 p-6 flex flex-col transform transition-transform duration-300"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Accessibility</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors"
          >
            <icons.close className="w-6 h-6"/>
          </button>
        </div>

        {/* Theme Setting */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2 text-gray-700 dark:text-gray-300">Theme</h3>
          <div className="flex gap-2">
            <button
              onClick={() => handleSettingChange('theme', 'light')}
              className={`w-full p-2 rounded-lg ${theme === 'light' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              Light
            </button>
            <button
              onClick={() => handleSettingChange('theme', 'dark')}
              className={`w-full p-2 rounded-lg ${theme === 'dark' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              Dark
            </button>
          </div>
        </div>

        {/* Font Size Setting */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2 text-gray-700 dark:text-gray-300">Font Size</h3>
          <div className="flex gap-2">
            {['text-base', 'text-lg', 'text-xl'].map(size => (
              <button
                key={size}
                onClick={() => handleSettingChange('fontSize', size)}
                className={`flex-1 p-2 rounded-lg ${fontSize === size ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
              >
                {size.split('-')[1].charAt(0).toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Font Family Setting */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2 text-gray-700 dark:text-gray-300">Font Style (Dyslexia-Friendly)</h3>
          <div className="flex gap-2">
            <button
              onClick={() => handleSettingChange('fontFamily', 'font-sans')}
              className={`w-full p-2 rounded-lg ${fontFamily === 'font-sans' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              Standard
            </button>
            <button
              onClick={() => handleSettingChange('fontFamily', 'font-lexend')}
              className={`w-full p-2 rounded-lg font-lexend ${fontFamily === 'font-lexend' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}
            >
              Lexend
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessibilityPanel;
