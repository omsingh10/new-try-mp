import React from 'react';
import { icons } from '../utils/icons';

const ModuleCard = ({ icon, title, description, color, onClick, progress }) => {
  const IconComponent = icons[icon];
  
  return (
    <button
      onClick={onClick}
      className={`relative group flex flex-col items-center justify-center text-center p-6 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 ease-in-out overflow-hidden h-48 w-full md:h-56 ${color} text-white`}
    >
      <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
      <div className="z-10 flex flex-col items-center w-full">
        {IconComponent && <IconComponent className="w-12 h-12 mb-3" />}
        <h3 className="font-bold text-lg md:text-xl mb-1 tracking-wide">{title}</h3>
        <p className="text-xs md:text-sm opacity-90 max-w-[12rem]">{description}</p>
        {typeof progress === 'number' && (
          <div className="w-full mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white/90 rounded-full transition-all" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
          </div>
        )}
      </div>
    </button>
  );
};

export default ModuleCard;
