import React, { useState } from 'react';
import { icons } from '../utils/icons';

const VRPlayground = ({ onBack }) => {
  const [selectedEnvironment, setSelectedEnvironment] = useState(null);

  if (!selectedEnvironment) {
    return (
      <div className="w-full max-w-4xl mx-auto p-8">
        <button onClick={onBack} className="flex items-center gap-2 mb-6 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors">
          <icons.back className="w-5 h-5" />
          <span>Dashboard</span>
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <icons.ar className="w-16 h-16 mx-auto text-red-500 mb-4"/>
            <h2 className="text-3xl font-bold mb-2">VR Playground</h2>
            <p className="text-gray-600 dark:text-gray-400">Choose your adventure!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button onClick={() => window.open('/vrplay.html', '_blank')} className="relative group flex flex-col items-center justify-center text-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 ease-in-out overflow-hidden h-64 bg-gradient-to-br from-green-500 to-emerald-600 text-white">
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-white bg-opacity-10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
              <div className="z-10 flex flex-col items-center">
                <div className="text-6xl mb-4">🌳</div>
                <h3 className="font-bold text-2xl mb-2">Alphabet Forest</h3>
                <p className="text-sm opacity-90">Learn ABCs in a magical forest</p>
              </div>
            </button>

            <button className="relative group flex flex-col items-center justify-center text-center p-8 rounded-2xl shadow-lg opacity-50 cursor-not-allowed h-64 bg-gradient-to-br from-gray-400 to-gray-500 text-white">
              <div className="z-10 flex flex-col items-center">
                <div className="text-6xl mb-4">🚧</div>
                <h3 className="font-bold text-2xl mb-2">More Coming Soon!</h3>
                <p className="text-sm opacity-90">Stay tuned for more adventures</p>
              </div>
            </button>
          </div>

          <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p className="text-sm text-center"><strong>💡 Tip:</strong> Click on Alphabet Forest to open the VR experience in a new window!</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default VRPlayground;
