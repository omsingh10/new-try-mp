import React from 'react';
import { icons } from '../utils/icons';

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { key: 'profile', label: 'Profile', icon: 'user' },
  { key: 'progress', label: 'Progress', icon: 'progress' },
  { key: 'settings', label: 'Settings', icon: 'settings' }
];

const Sidebar = ({ current, onSelect, theme, toggleTheme }) => {
  return (
  <aside className="hidden md:flex flex-col w-56 bg-[#0e1116] dark:bg-[#0b0f14] text-gray-300 border-r border-gray-800/60 light:bg-white light:text-gray-700 light:border-gray-200">
  <div className="p-5 pb-4 flex items-center gap-2 text-blue-400 font-semibold text-lg tracking-wide light:text-blue-600">
        <icons.robot className="w-7 h-7" />
        <span>Dyslexia Support</span>
      </div>
      <nav className="flex-1 px-3 space-y-1 mt-2">
        {navItems.map(item => {
          const ActiveIcon = icons[item.icon] || icons.grid;
          const active = current === item.key || (item.key === 'dashboard' && current === 'dashboard');
          return (
            <button
              key={item.key}
              onClick={() => onSelect(item.key === 'dashboard' ? 'dashboard' : item.key)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${active
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 light:bg-blue-600 light:text-white'
                : 'hover:bg-gray-800/60 text-gray-400 hover:text-gray-100 light:text-gray-500 light:hover:text-gray-900 light:hover:bg-gray-100'} `}
            >
              <ActiveIcon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
  <div className="px-4 py-4 border-t border-gray-800/60 space-y-3 light:border-gray-200">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center justify-between text-xs font-medium bg-gray-800/50 hover:bg-gray-700/60 px-3 py-2 rounded-lg light:bg-gray-100 light:hover:bg-gray-200 light:text-gray-700"
        >
          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          <span className="text-yellow-300">{theme === 'dark' ? '☀️' : '🌙'}</span>
        </button>
  <button className="w-full flex items-center gap-2 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-900/20 px-3 py-2 rounded-lg light:hover:bg-red-100 light:text-red-500">
          <icons.logout className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
