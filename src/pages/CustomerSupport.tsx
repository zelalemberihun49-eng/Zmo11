import React, { useState } from 'react';
import { Truck, ShieldCheck, RefreshCw, CheckCircle2, Search } from 'lucide-react';

export const CustomerSupport: React.FC = () => {
  const [trackingNo, setTrackingNo] = useState('');
  const [orderStatus, setOrderStatus] = useState<{
    id: string;
    status: string;
    estimatedDelivery: string;
    step: number;
  } | null>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNo.trim()) {
      setOrderStatus({
        id: trackingNo,
        status: 'Processing',
        estimatedDelivery: 'August 5, 2026',
        step: 2,
      });
    }
  };

  return (
    <div className="pt-28 pb-20 bg-[#0F0F0F] text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Order Tracking System */}
        <div className="bg-[#0A0A0A] border border-[#C9A227]/30 p-8 sm:p-10 mb-12 shadow-2xl">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 px-3 py-1 border border-[#C9A227]/40 bg-[#C9A227]/10 text-[#C9A227] text-[10px] font-mono uppercase tracking-[0.2em] mb-3">
              <Truck className="w-3.5 h-3.5" /> Express Dispatch & Tracking
            </span>
            <h2 className="text-3xl font-serif font-bold italic text-white">የትዕዛዝ መከታተያ (Track Your Order)</h2>
            <p className="text-xs text-stone-400 mt-2 font-light">
              የትዕዛዝ ቁጥርዎን (Order ID) በማስገባት ያለበትን ደረጃ ይከታተሉ (Enter your order number to trace live loom & shipping progress)
            </p>
          </div>

          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-6">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-stone-400" />
              <input
                type="text"
                required
                placeholder="ምሳሌ: HLN-99823"
                value={trackingNo}
                onChange={(e) => setTrackingNo(e.target.value)}
                className="w-full bg-black border border-white/10 pl-10 pr-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white font-mono"
              />
            </div>
            <button
              type="submit"
              className="bg-[#C9A227] hover:bg-white text-black font-bold px-6 py-3 text-xs uppercase tracking-widest font-mono transition-colors"
            >
              ተከታተል (Track)
            </button>
          </form>

          {orderStatus && (
            <div className="bg-black border border-white/10 p-6 text-center space-y-4 font-mono">
              <div className="inline-flex items-center gap-2 bg-[#C9A227]/10 text-[#C9A227] px-4 py-1.5 border border-[#C9A227]/30 text-xs">
                <span>Order ID: {orderStatus.id}</span> • <span>Status: {orderStatus.status} (በስፌት/በዝግጅት ላይ)</span>
              </div>
              <p className="text-xs text-stone-300 font-sans">
                የሚደርስበት ግምታዊ ቀን (Estimated Delivery): <strong className="text-[#C9A227] font-mono">{orderStatus.estimatedDelivery}</strong>
              </p>
              
              {/* Progress Steps */}
              <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto text-[10px] text-stone-400 pt-4 border-t border-white/10">
                <div className="text-center">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A227] mx-auto mb-1" />
                  <span className="text-[#C9A227] font-bold block">1. ትዕዛዝ ተቀብለናል</span>
                  <span className="text-[9px] text-stone-500">Order Placed</span>
                </div>
                <div className="text-center">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A227] mx-auto mb-1 animate-pulse" />
                  <span className="text-[#C9A227] font-bold block">2. በዝግጅት ላይ</span>
                  <span className="text-[9px] text-stone-500">In Tailoring</span>
                </div>
                <div className="text-center opacity-40">
                  <Truck className="w-5 h-5 text-stone-600 mx-auto mb-1" />
                  <span className="block">3. ማድረስ</span>
                  <span className="text-[9px]">Shipped</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Legal & Policies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0A0A0A] border border-white/10 p-6 space-y-3">
            <h3 className="text-base font-serif font-bold italic text-[#C9A227] flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-[#C9A227]" /> የእቃ መመለሻ መመሪያ (Return Policy)
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              የገዙት የባህል አልባሳት መጠን (Size) ካልተመካዎት ወይም የጥራት ጉድለት ካለው፣ እቃው በደረስዎት በ <strong className="text-white font-mono">7 ቀናት</strong> ውስጥ ያለ ምንም ተጨማሪ ክፍያ መመለስ ወይም ማስቀየር ይችላሉ። (Enjoy a 7-day hassle-free exchange window for sizing or artisan defect adjustments).
            </p>
          </div>

          <div className="bg-[#0A0A0A] border border-white/10 p-6 space-y-3">
            <h3 className="text-base font-serif font-bold italic text-[#C9A227] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#C9A227]" /> የህግ እና የደህንነት ውል (Terms & Security)
            </h3>
            <p className="text-xs text-stone-300 leading-relaxed font-light">
              በ Helen Platform ላይ የሚደረጉ ክፍያዎች በሙሉ በቴሌብር እና በባንክ የተጠበቁ ናቸው። የደንበኞች መረጃ ለሶስተኛ ወገን አላፊ አይሰጥም። (All payments processed directly through Telebirr, CBE Birr, and Bank transfers with full end-to-end encryption).
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
