import React from 'react';
import { Link } from 'react-router-dom';
import type { Monument } from '../types';

interface MonumentCardProps {
  monument: Monument;
}

export const MonumentCard: React.FC<MonumentCardProps> = ({ monument }) => {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-white dark:bg-[#2a1a1a] shadow-[0_2px_8px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-shadow duration-300">
      <div className="relative h-60 w-full overflow-hidden">
        <div
          className="w-full h-full bg-center bg-cover bg-no-repeat transform group-hover:scale-105 transition-transform duration-500"
          style={{ backgroundImage: `url("${monument.image}")` }}
        ></div>
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/70 backdrop-blur px-2 py-1 rounded text-xs font-bold uppercase tracking-wider text-primary dark:text-red-300">
          {monument.category}
        </div>
        {monument.unescoStatus && (
          <div className="absolute top-3 left-3 bg-yellow-500/90 backdrop-blur px-2 py-1 rounded text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">verified</span>
            UNESCO
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1 text-text-sub dark:text-gray-400 text-sm">
            <span className="material-symbols-outlined text-sm">location_on</span>
            {monument.location}, {monument.country}
          </div>
          <h3 className="text-[#181010] dark:text-white text-xl font-bold font-serif leading-tight">
            {monument.title}
          </h3>
          <p className="text-[#8d5e5e] dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
            {monument.description}
          </p>
        </div>
        <Link 
          to={`/monument/${monument.id}`} 
          className="mt-auto flex w-full items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold hover:bg-[#660000] transition-colors gap-2"
        >
          <span>View History</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </div>
    </article>
  );
};

export default MonumentCard;
