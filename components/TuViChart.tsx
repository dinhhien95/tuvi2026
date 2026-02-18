
import React from 'react';
import { ChartData } from '../types';
import PalaceCell from './PalaceCell';

interface TuViChartProps {
  data: ChartData;
}

const TuViChart: React.FC<TuViChartProps> = ({ data }) => {
  // Reorder palaces to fit the clockwise layout 
  // Traditional layout: 0-11 in a square ring
  const p = data.palaces;
  
  return (
    <div className="max-w-4xl mx-auto glass-panel p-4 rounded-xl shadow-2xl border border-amber-900/20">
      <div className="grid grid-cols-4 grid-rows-4 gap-0 border border-amber-900/40 bg-[#0c051a]">
        {/* Top Row: 5, 6, 7, 8 */}
        <PalaceCell palace={p[5]} />
        <PalaceCell palace={p[6]} />
        <PalaceCell palace={p[7]} />
        <PalaceCell palace={p[8]} />

        {/* Mid Row 1: 4, Center, 9 */}
        <PalaceCell palace={p[4]} />
        <div className="col-span-2 row-span-2 flex flex-col items-center justify-center bg-black/40 p-4 border border-amber-900/20">
          <h2 className="text-2xl font-serif gold-text font-bold mb-1">LÁ SỐ TỬ VI</h2>
          <div className="text-[10px] text-amber-200/60 uppercase tracking-widest mb-4">Cung Của Mệnh Số</div>
          
          <div className="text-left w-full space-y-1 text-xs text-slate-300">
            <p><span className="text-amber-500">Họ tên:</span> {data.userInfo.fullName}</p>
            <p><span className="text-amber-500">Năm:</span> {data.lunarInfo.canChiYear} ({data.lunarInfo.element})</p>
            <p><span className="text-amber-500">Giờ sinh:</span> {data.userInfo.birthTime}</p>
            <p><span className="text-amber-500">Bản mệnh:</span> Lư Trung Hỏa</p>
          </div>
        </div>
        <PalaceCell palace={p[9]} />

        {/* Mid Row 2: 3, 10 */}
        <PalaceCell palace={p[3]} />
        <PalaceCell palace={p[10]} />

        {/* Bottom Row: 2, 1, 0, 11 */}
        <PalaceCell palace={p[2]} />
        <PalaceCell palace={p[1]} />
        <PalaceCell palace={p[0]} className="border-2 border-amber-500/40" />
        <PalaceCell palace={p[11]} />
      </div>
      <p className="text-center text-[10px] text-slate-500 mt-4 italic">© 2024 Tử Vi Đại Việt - Luận Giải Bí Mật Mệnh Số</p>
    </div>
  );
};

export default TuViChart;
