import React from 'react';
import { icons } from '../utils/icons';

const ModuleCard = ({ icon, title, description, color, onClick }) => {
  const IconComponent = icons[icon];
  
  return (
    <button
      onClick={onClick}
      className={`relative group flex flex-col items-center justify-center text-center p-6 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 ease-in-out overflow-hidden h-48 w-full md:h-56 ${color} text-white`}
    >
      <div className="absolute -top-4 -right-4 w-20 h-20 bg-white bg-opacity-10 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
      <div className="z-10 flex flex-col items-center">
        {IconComponent && <IconComponent className="w-12 h-12 mb-3" />}
        <h3 className="font-bold text-xl mb-1">{title}</h3>
        <p className="text-sm opacity-90">{description}</p>
      </div>
    </button>
  );
};

export default ModuleCard;
