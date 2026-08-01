import React, { useState } from 'react';
import { Gift, Sparkles, CheckCircle2 } from 'lucide-react';

interface GiftCardBannerProps {
  onBuyGiftCard?: (amount: number) => void;
}

export const GiftCardBanner: React.FC<GiftCardBannerProps> = ({ onBuyGiftCard }) => {
  const [selectedAmount, setSelectedAmount] = useState<number>(10000);
  const [showForm, setShowForm] = useState(false);
  const [recipientName, setRecipientName] = useState('');
  const [purchased, setPurchased] = useState(false);

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    setPurchased(true);
    if (onBuyGiftCard) onBuyGiftCard(selectedAmount);
  };

  return (
    <div className="bg-[#050505] border border-[#C9A227]/40 p-6 sm:p-8 rounded-none my-8 relative overflow-hidden shadow-2xl">
      <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-[#C9A227]/5 rounded-full blur-2xl pointer-events-none" />

      {purchased ? (
        <div className="text-center py-6 space-y-3 font-mono">
          <CheckCircle2 className="w-10 h-10 text-[#C9A227] mx-auto animate-pulse" />
          <h4 className="font-serif font-bold italic text-white text-lg">የስጦታ ካርዱ በስኬት ተላከ!</h4>
          <p className="text-xs text-stone-300 font-sans">
            ለ <strong className="text-[#C9A227]">{recipientName}</strong> የ {selectedAmount.toLocaleString()} ETB የ Helen Traditional Luxury Gift Voucher በኤስኤምኤስ እና በቴሌግራም ተልኳል።
          </p>
          <button
            onClick={() => {
              setPurchased(false);
              setShowForm(false);
            }}
            className="mt-2 text-[10px] text-[#C9A227] border border-[#C9A227]/40 px-4 py-1.5 uppercase tracking-widest"
          >
            ሌላ ስጦታ ላክ (Send Another Gift)
          </button>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 border border-[#C9A227] flex items-center justify-center shrink-0 mt-1">
              <Gift className="w-6 h-6 text-[#C9A227]" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#C9A227] mb-1">
                <Sparkles className="w-3 h-3" /> Worldwide Habesha Diaspora Gift Service
              </div>
              <h3 className="font-serif font-bold text-white text-xl italic">
                ለወዳጅ ዘመድዎ የባህል አልባሳት በስጦታ ይላኩ (Gift Habesha Elegance)
              </h3>
              <p className="text-xs text-stone-400 mt-1 font-light leading-relaxed">
                በዓለም ዙሪያ ሆነው በኢትዮጵያ ላሉ ቤተሰቦችዎ Luxury Habesha Kemis, Gondar Suits, or Custom Tailoring በስጦታ ካርድ ይላኩ።
              </p>
            </div>
          </div>

          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="bg-[#C9A227] hover:bg-white text-black font-bold text-xs uppercase font-mono px-6 py-3.5 tracking-widest shrink-0 transition-colors shadow-lg shadow-[#C9A227]/10"
            >
              Gift Card ይግዙ (Buy Gift Card)
            </button>
          ) : (
            <form onSubmit={handlePurchase} className="w-full lg:w-auto bg-stone-900 border border-white/10 p-4 space-y-3 font-mono">
              <div className="flex gap-2 text-xs">
                {[5000, 10000, 25000].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedAmount(amt)}
                    className={`px-3 py-1.5 border text-[11px] font-bold ${
                      selectedAmount === amt ? 'bg-[#C9A227] text-black border-[#C9A227]' : 'border-stone-700 text-stone-300'
                    }`}
                  >
                    {amt.toLocaleString()} ETB
                  </button>
                ))}
              </div>
              <input
                type="text"
                required
                placeholder="የተቀባዩ ስም (Recipient Name)"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full bg-black border border-stone-800 p-2 text-xs text-white outline-none focus:border-[#C9A227]"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#C9A227] text-black font-bold py-2 text-[11px] uppercase tracking-wider"
                >
                  ክፈል። (Send Gift)
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-3 text-stone-400 hover:text-white text-[11px]"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
