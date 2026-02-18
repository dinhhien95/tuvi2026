
import React, { useState } from 'react';
import { BANK_INFO } from '../constants';
import { getSessionId } from '../utils/astrology';
import { CheckCircle2, Copy, ExternalLink } from 'lucide-react';

interface PaywallProps {
  onPaid: () => void;
}

const Paywall: React.FC<PaywallProps> = ({ onPaid }) => {
  const sessionId = getSessionId();
  const [isVerifying, setIsVerifying] = useState(false);
  const addInfo = `MOKHOA_TUVI_${sessionId}`;
  
  const qrUrl = `https://img.vietqr.io/image/tcb-${BANK_INFO.account}-compact2.png?amount=${BANK_INFO.amount}&addInfo=${addInfo}&accountName=Doan%20Van%20Hien`;

  const handleVerify = () => {
    setIsVerifying(true);
    // Mock verification
    setTimeout(() => {
      localStorage.setItem('tuvi_is_paid', 'true');
      onPaid();
      setIsVerifying(false);
    }, 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Đã sao chép!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-[#1a0b2e] border border-amber-900/50 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-scaleIn">
        <div className="bg-amber-600 p-4 text-center">
          <h3 className="text-white font-bold text-xl uppercase tracking-wider">Mở khóa toàn bộ luận giải</h3>
          <p className="text-amber-100 text-sm">Chỉ 19.000 VNĐ - Xem vĩnh viễn lá số này</p>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <div className="bg-white p-2 rounded-lg border-4 border-amber-500/20">
              <img src={qrUrl} alt="QR Thanh Toán" className="w-64 h-64 object-contain" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm p-3 bg-white/5 rounded-lg border border-white/10">
              <span className="text-slate-400">Ngân hàng:</span>
              <span className="text-white font-medium">{BANK_INFO.name}</span>
            </div>
            <div className="flex justify-between items-center text-sm p-3 bg-white/5 rounded-lg border border-white/10">
              <span className="text-slate-400">Số tài khoản:</span>
              <div className="flex items-center gap-2">
                <span className="text-white font-bold">{BANK_INFO.account}</span>
                <button onClick={() => copyToClipboard(BANK_INFO.account)}><Copy size={14} className="text-amber-500" /></button>
              </div>
            </div>
            <div className="flex justify-between items-center text-sm p-3 bg-white/5 rounded-lg border border-white/10">
              <span className="text-slate-400">Nội dung CK:</span>
              <div className="flex items-center gap-2">
                <span className="text-amber-500 font-bold">{addInfo}</span>
                <button onClick={() => copyToClipboard(addInfo)}><Copy size={14} className="text-amber-500" /></button>
              </div>
            </div>
          </div>

          <button
            disabled={isVerifying}
            onClick={handleVerify}
            className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-slate-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            {isVerifying ? (
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
            ) : (
              <>
                <CheckCircle2 size={20} />
                Tôi đã thanh toán
              </>
            )}
          </button>

          <p className="text-center text-[10px] text-slate-500">
            Hệ thống sẽ tự động mở khóa sau khi nhận được tiền. <br/>
            Liên hệ hỗ trợ nếu gặp vấn đề: 09xx xxx xxx
          </p>
        </div>
      </div>
    </div>
  );
};

export default Paywall;
