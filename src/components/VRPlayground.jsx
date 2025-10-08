import React, { useState, useEffect } from 'react';
import { icons } from '../utils/icons';

// Map environments to their static HTML sources
const ENV_SOURCES = {
  alphabet: '/vrplay.html',
  numbers: '/mathiland.html'
};

const VRPlayground = ({ onBack }) => {
  const [selected, setSelected] = useState(null); // 'alphabet' | 'numbers' | null
  const [loading, setLoading] = useState(false);

  // When environment changes, show a tiny loading shimmer until iframe reports load
  useEffect(() => {
    if (selected) setLoading(true);
  }, [selected]);

  const exitEnvironment = () => {
    setSelected(null);
    setLoading(false);
  };

  if (!selected) {
    return (
      <div className="w-full max-w-5xl mx-auto p-6 md:p-8">
        <button onClick={onBack} className="flex items-center gap-2 mb-6 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
          <icons.back className="w-5 h-5" />
          <span>Dashboard</span>
        </button>
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-10 overflow-hidden relative">
          <div className="text-center mb-10">
            <icons.ar className="w-16 h-16 mx-auto text-red-500 mb-4"/>
            <h2 className="text-3xl font-bold mb-2 tracking-tight">VR Playground</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">Dive into immersive learning worlds—all inside the app (no new tabs).</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button onClick={() => setSelected('alphabet')} className="relative group flex flex-col items-center justify-center text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden h-64 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
              <div className="absolute -top-6 -right-6 w-40 h-40 bg-white/10 rounded-full blur-sm group-hover:scale-150 transition-transform duration-500"/>
              <div className="z-10 flex flex-col items-center">
                <div className="text-6xl mb-4">🌳</div>
                <h3 className="font-bold text-2xl mb-2">Alphabet Forest</h3>
                <p className="text-sm opacity-90">Learn ABCs in a magical forest</p>
              </div>
            </button>
            <button onClick={() => setSelected('numbers')} className="relative group flex flex-col items-center justify-center text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden h-64 bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
              <div className="absolute -top-6 -right-6 w-40 h-40 bg-white/10 rounded-full blur-sm group-hover:scale-150 transition-transform duration-500"/>
              <div className="z-10 flex flex-col items-center">
                <div className="text-6xl mb-4">🏝️</div>
                <h3 className="font-bold text-2xl mb-2">Number Islands</h3>
                <p className="text-sm opacity-90">Math adventures across mystical islands</p>
              </div>
            </button>
          </div>
          <div className="mt-10 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg text-center text-sm text-blue-800 dark:text-blue-200 font-medium">
            Choose a world to launch it inline. Press the Back button in the top-left of a world to return here.
          </div>
        </div>
      </div>
    );
  }

  // Inline environment view
  const src = ENV_SOURCES[selected];
  return (
    <div className="relative w-full h-[calc(100vh-2rem)] sm:h-[calc(100vh-3rem)] -m-4 sm:-m-6 md:-m-8">
      {/* Back to dashboard */}
      <div className="absolute top-4 left-4 z-50 flex gap-2">
        <button onClick={exitEnvironment} className="px-4 py-2 rounded-lg bg-white/90 hover:bg-white text-gray-800 font-semibold shadow backdrop-blur">
          ← Worlds
        </button>
        <button onClick={onBack} className="px-4 py-2 rounded-lg bg-white/70 hover:bg-white text-gray-600 font-medium shadow-sm backdrop-blur">
          Dashboard
        </button>
      </div>
      {/* Loading overlay */}
      {loading && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 bg-gray-900/80 text-white text-sm">
          <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
          <p className="tracking-wide font-medium">Loading {selected === 'alphabet' ? 'Alphabet Forest' : 'Number Islands'}…</p>
        </div>
      )}
      <iframe
        title={selected}
        src={src}
        className="w-full h-full border-0 bg-black"
        allow="xr-spatial-tracking; vr; fullscreen"
        onLoad={() => setLoading(false)}
      />
    </div>
  );
};

export default VRPlayground;
