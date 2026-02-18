
import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Lock } from 'lucide-react';

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  isLocked?: boolean;
  onUnlockClick?: () => void;
}

const Accordion: React.FC<AccordionProps> = ({ title, children, isLocked, onUnlockClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={() => !isLocked && setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors group"
      >
        <span className="text-lg font-medium text-slate-200 group-hover:text-amber-400 transition-colors">
          {title}
        </span>
        {isLocked ? (
          <div onClick={(e) => { e.stopPropagation(); onUnlockClick?.(); }} className="flex items-center gap-2 bg-amber-500/10 text-amber-500 px-3 py-1 rounded-full text-sm font-semibold hover:bg-amber-500/20 cursor-pointer">
            <Lock size={14} />
            Mở khóa
          </div>
        ) : (
          isOpen ? <ChevronUp className="text-slate-500" /> : <ChevronDown className="text-slate-500" />
        )}
      </button>
      
      {isOpen && !isLocked && (
        <div className="p-5 pt-0 text-slate-400 leading-relaxed whitespace-pre-wrap animate-fadeIn">
          {children}
        </div>
      )}

      {isLocked && (
        <div className="px-5 pb-5 relative overflow-hidden h-24">
          <div className="text-slate-600 blur-[2px] select-none">
            {children}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#090312] via-transparent to-transparent flex items-end justify-center pb-2">
             <span className="text-[10px] text-amber-500/40 uppercase tracking-widest">Nội dung trả phí</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Accordion;
