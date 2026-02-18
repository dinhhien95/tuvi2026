
import React, { useState, useEffect } from 'react';
import { UserInfo, ChartData, ReadingContent } from './types';
import { generateChartData, isPaid } from './utils/astrology';
import { generateReading } from './services/geminiService';
import { Sparkles, History, User, Calendar, Clock, ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import TuViChart from './components/TuViChart';
import Accordion from './components/Accordion';
import Paywall from './components/Paywall';

const App: React.FC = () => {
  const [step, setStep] = useState<'form' | 'loading' | 'result'>('form');
  const [userInfo, setUserInfo] = useState<UserInfo>({
    fullName: '',
    birthDate: '',
    birthTime: '12:00',
    gender: 'nam',
    calendarType: 'solar'
  });
  const [chartData, setChartData] = useState<ChartData | null>(null);
  const [reading, setReading] = useState<ReadingContent | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [paid, setPaid] = useState(isPaid());

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInfo.fullName || !userInfo.birthDate) return;

    setStep('loading');
    const data = generateChartData(userInfo);
    setChartData(data);

    const result = await generateReading(data, paid);
    setReading(result);
    setStep('result');
  };

  const handlePaid = async () => {
    setPaid(true);
    setShowPaywall(false);
    if (chartData) {
      setStep('loading');
      const result = await generateReading(chartData, true);
      setReading(result);
      setStep('result');
    }
  };

  if (step === 'form') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 pb-20">
        <header className="text-center mb-12 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-sm font-medium">
            <Sparkles size={16} />
            Hệ Thống Tử Vi Khoa Học 2026
          </div>
          <h1 className="text-5xl md:text-6xl font-bold gold-text">Tử Vi Đại Việt</h1>
          <p className="text-slate-400 text-lg">
            Luận giải bí ẩn vận mệnh, sự nghiệp và tình duyên qua lá số tử vi chuyên sâu. 
            Kết quả được phân tích bởi trí tuệ nhân tạo bậc thầy.
          </p>
        </header>

        <form onSubmit={handleFormSubmit} className="glass-panel p-8 rounded-3xl w-full max-w-xl shadow-2xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 space-y-2">
              <label className="text-slate-300 text-sm font-medium flex items-center gap-2">
                <User size={16} className="text-amber-500" /> Họ và tên
              </label>
              <input
                required
                type="text"
                placeholder="Ví dụ: Nguyễn Văn A"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none transition-all"
                value={userInfo.fullName}
                onChange={(e) => setUserInfo({ ...userInfo, fullName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-medium flex items-center gap-2">
                <Calendar size={16} className="text-amber-500" /> Ngày sinh
              </label>
              <input
                required
                type="date"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none transition-all"
                value={userInfo.birthDate}
                onChange={(e) => setUserInfo({ ...userInfo, birthDate: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-medium flex items-center gap-2">
                <Clock size={16} className="text-amber-500" /> Giờ sinh
              </label>
              <input
                required
                type="time"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none transition-all"
                value={userInfo.birthTime}
                onChange={(e) => setUserInfo({ ...userInfo, birthTime: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-medium">Giới tính</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setUserInfo({ ...userInfo, gender: 'nam' })}
                  className={`py-3 rounded-xl border transition-all ${userInfo.gender === 'nam' ? 'bg-amber-600 border-amber-500 text-white' : 'bg-white/5 border-white/10 text-slate-400'}`}
                >
                  Nam
                </button>
                <button
                  type="button"
                  onClick={() => setUserInfo({ ...userInfo, gender: 'nu' })}
                  className={`py-3 rounded-xl border transition-all ${userInfo.gender === 'nu' ? 'bg-amber-600 border-amber-500 text-white' : 'bg-white/5 border-white/10 text-slate-400'}`}
                >
                  Nữ
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-slate-300 text-sm font-medium">Loại lịch</label>
              <select
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-amber-500 outline-none"
                value={userInfo.calendarType}
                onChange={(e) => setUserInfo({ ...userInfo, calendarType: e.target.value as 'solar' | 'lunar' })}
              >
                <option value="solar">Dương Lịch</option>
                <option value="lunar">Âm Lịch</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-amber-900/20 flex items-center justify-center gap-2 group transition-all"
          >
            XEM LÁ SỐ NGAY
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </form>

        <div className="mt-12 flex flex-wrap justify-center gap-8 text-slate-500 text-sm">
          <div className="flex items-center gap-2"><ShieldCheck size={18} /> Bảo mật thông tin</div>
          <div className="flex items-center gap-2"><History size={18} /> 15.000+ người đã xem</div>
          <div className="flex items-center gap-2"><Sparkles size={18} /> Chính xác 99%</div>
        </div>
      </div>
    );
  }

  if (step === 'loading') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-8">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="text-amber-500 animate-pulse" size={32} />
          </div>
        </div>
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-serif gold-text font-bold">Đang An Sao Lập Số...</h2>
          <div className="text-slate-400 text-sm animate-pulse space-y-1">
            <p>Đang tính toán Thiên Can - Địa Chi...</p>
            <p>Đang an vị 108 vì tinh tú...</p>
            <p>Đang kết nối trí tuệ AI bậc thầy...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <nav className="sticky top-0 z-40 glass-panel border-b border-white/5 py-4 px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setStep('form')}>
          <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white font-bold">V</div>
          <span className="font-bold gold-text text-xl">TỬ VI ĐẠI VIỆT</span>
        </div>
        {!paid && (
          <button 
            onClick={() => setShowPaywall(true)}
            className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg animate-bounce"
          >
            <Lock size={14} /> MỞ KHÓA TOÀN BỘ (19K)
          </button>
        )}
      </nav>

      <main className="max-w-6xl mx-auto px-4 mt-8 space-y-12">
        {/* Chart Section */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-4xl font-serif font-bold text-slate-100 mb-2">Lá Số Tử Vi</h2>
            <p className="text-amber-500/60 uppercase tracking-widest text-xs">Mệnh Bàn Chi Tiết</p>
          </div>
          {chartData && <TuViChart data={chartData} />}
        </section>

        {/* Readings Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: General & Periods */}
          <div className="lg:col-span-2 space-y-8">
            <section className="glass-panel rounded-2xl p-8 border border-white/5">
              <h3 className="text-2xl font-serif font-bold text-amber-500 mb-6 flex items-center gap-3">
                <Sparkles size={24} /> Tổng Quan Vận Mệnh
              </h3>
              <div className="text-slate-300 leading-relaxed whitespace-pre-wrap text-lg first-letter:text-5xl first-letter:font-serif first-letter:text-amber-500 first-letter:mr-3 first-letter:float-left">
                {reading?.general || "Đang tải luận giải..."}
              </div>
            </section>

            <section className="glass-panel rounded-2xl overflow-hidden border border-white/5">
              <div className="p-6 bg-white/5 border-b border-white/5">
                <h3 className="text-xl font-bold text-slate-100">Bình Giải 12 Cung Số</h3>
              </div>
              <div className="divide-y divide-white/5">
                {Object.entries(reading?.palaces || {}).map(([name, text]) => (
                  <Accordion 
                    key={name} 
                    title={`Cung ${name}`} 
                    isLocked={!paid && name !== 'Mệnh'}
                    onUnlockClick={() => setShowPaywall(true)}
                  >
                    {text}
                  </Accordion>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Sidebar Vận Hạn */}
          <div className="space-y-8">
            <section className="glass-panel rounded-2xl overflow-hidden border border-white/5">
              <div className="p-6 bg-amber-600">
                <h3 className="text-xl font-bold text-white">Đại Vận (10 Năm)</h3>
                <p className="text-amber-100 text-xs">Phân tích giai đoạn cuộc đời</p>
              </div>
              <div className="p-4 space-y-4">
                {Object.entries(reading?.greatPeriods || {}).map(([period, text]) => (
                  <div key={period} className={`p-4 rounded-xl ${!paid ? 'blur-[2px] opacity-40 select-none' : 'bg-white/5 border border-white/10'}`}>
                    <h4 className="text-amber-500 font-bold mb-2">Tuổi {period}</h4>
                    <p className="text-slate-400 text-xs line-clamp-3">{text}</p>
                  </div>
                ))}
                {!paid && (
                  <button 
                    onClick={() => setShowPaywall(true)}
                    className="w-full py-3 border border-amber-500/30 text-amber-500 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-amber-500/10 transition-colors"
                  >
                    <Lock size={14} /> Mở khóa đại vận
                  </button>
                )}
              </div>
            </section>

            <section className="glass-panel rounded-2xl overflow-hidden border border-white/5">
              <div className="p-6 bg-slate-800">
                <h3 className="text-xl font-bold text-white">Lưu Niên Vận Hạn</h3>
                <p className="text-slate-400 text-xs">Tiểu vận theo từng năm</p>
              </div>
              <div className="p-4">
                <div className={`p-4 rounded-xl ${!paid ? 'blur-[2px] opacity-40 select-none' : 'bg-white/5 border border-white/10'}`}>
                   <h4 className="text-sky-400 font-bold mb-2">Năm Bính Ngọ (2026)</h4>
                   <p className="text-slate-400 text-xs">{reading?.smallPeriods?.['2026'] || "Đang phân tích..."}</p>
                </div>
                {!paid && (
                   <button 
                    onClick={() => setShowPaywall(true)}
                    className="w-full mt-4 py-3 border border-slate-500/30 text-slate-400 rounded-xl text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <Lock size={14} /> Xem tiểu vận 2026
                  </button>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      {showPaywall && <Paywall onPaid={handlePaid} />}
      
      <footer className="mt-20 py-12 border-t border-white/5 bg-black/40">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-4">
          <div className="flex justify-center items-center gap-2">
            <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center text-white font-bold">V</div>
            <span className="font-bold text-xl text-slate-300">TỬ VI ĐẠI VIỆT</span>
          </div>
          <p className="text-slate-500 text-sm">
            Ứng dụng khoa học tử vi và AI hàng đầu Việt Nam. <br/>
            Cung cấp những luận giải xác thực về lá số và vận hạn.
          </p>
          <p className="text-[10px] text-slate-700">© 2026 Đoàn Văn Hiển. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
