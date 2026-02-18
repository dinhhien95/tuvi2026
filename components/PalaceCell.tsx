
import React from 'react';
import { PalaceData } from '../types';

interface PalaceCellProps {
  palace: PalaceData;
  className?: string;
}

const PalaceCell: React.FC<PalaceCellProps> = ({ palace, className }) => {
  return (
    <div className={`p-2 border border-amber-900/30 min-h-[140px] flex flex-col relative overflow-hidden group hover:bg-white/5 transition-colors ${className}`}>
      {/* Corner Label */}
      <div className="absolute top-0 right-0 bg-amber-900/40 text-[10px] px-1.5 py-0.5 text-amber-200">
        {palace.location}
      </div>

      {/* Palace Name */}
      <h4 className="text-amber-500 font-bold text-center text-sm mb-2 border-b border-amber-900/20 pb-1">
        Cung {palace.name}
      </h4>

      {/* Major Stars */}
      <div className="flex flex-col items-center mb-2">
        {palace.majorStars.map((star, i) => (
          <span key={i} className="text-red-400 font-bold text-xs leading-tight">
            {star} (Miếu)
          </span>
        ))}
      </div>

      {/* Minor Stars */}
      <div className="flex flex-wrap gap-1 justify-center">
        {palace.minorStars.map((star, i) => (
          <span key={i} className="text-sky-300 text-[9px] px-1 rounded bg-sky-900/20">
            {star}
          </span>
        ))}
      </div>

      {/* Footer Info */}
      <div className="mt-auto text-[8px] flex justify-between text-slate-500 uppercase tracking-tighter">
        <span>{palace.element}</span>
        <span>Mão</span>
      </div>
    </div>
  );
};

export default PalaceCell;
