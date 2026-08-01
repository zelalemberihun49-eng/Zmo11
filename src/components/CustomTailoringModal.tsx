import React, { useState } from 'react';
import { Ruler, Sparkles, X, CheckCircle2 } from 'lucide-react';

interface CustomTailoringModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

export const CustomTailoringModal: React.FC<CustomTailoringModalProps> = ({
  isOpen,
  onClose,
  productName,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [measurements, setMeasurements] = useState({
    chest: '',
    waist: '',
    hips: '',
    height: '',
    shoulder: '',
    notes: '',
    unit: 'cm' as 'cm' | 'inches',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0A0A0A] border border-[#C9A227]/40 p-6 sm:p-8 w-full max-w-lg text-white relative shadow-2xl my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4 font-mono">
            <CheckCircle2 className="w-12 h-12 text-[#C9A227] mx-auto animate-bounce" />
            <h3 className="text-xl font-serif font-bold italic text-white">የልክ ስፌት ትእዛዝዎ ተመዝግቧል!</h3>
            <p className="text-stone-300 text-xs font-sans leading-relaxed">
              የላኳቸው የሰውነት መጠኖች በ Shiro Meda Master Tailors ተመዝግበዋል። ልብሱ በሚሰራበት ወቅት አስፈላጊ ከሆነ በስልክ እንደውላለን።
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 bg-[#C9A227] text-black font-bold px-6 py-2.5 text-xs uppercase tracking-widest"
            >
              ተመለስ (Close Window)
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Ruler className="w-5 h-5 text-[#C9A227]" />
                <h3 className="text-lg font-serif font-bold italic text-white">የልክ ስፌት ማዘዣ (Custom Tailoring)</h3>
              </div>
              <div className="flex bg-black border border-white/10 text-[10px] font-mono">
                <button
                  type="button"
                  onClick={() => setMeasurements({ ...measurements, unit: 'cm' })}
                  className={`px-2.5 py-1 ${measurements.unit === 'cm' ? 'bg-[#C9A227] text-black font-bold' : 'text-stone-400'}`}
                >
                  CM
                </button>
                <button
                  type="button"
                  onClick={() => setMeasurements({ ...measurements, unit: 'inches' })}
                  className={`px-2.5 py-1 ${measurements.unit === 'inches' ? 'bg-[#C9A227] text-black font-bold' : 'text-stone-400'}`}
                >
                  INCH
                </button>
              </div>
            </div>

            {productName && (
              <p className="text-xs text-[#C9A227] font-mono">
                Item: <span className="text-white italic">{productName}</span>
              </p>
            )}

            <p className="text-xs text-stone-400 font-light">
              ትክክለኛ መጠንዎን ያስገቡ፤ የእኛ ባለሙያ ሰፊዎች በልክዎ ያዘጋጁታል። (Enter precise body measurements for master Ethiopian weavers).
            </p>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-stone-300 mb-1">ደረት (Chest/Bust) *</label>
                <input
                  type="number"
                  required
                  placeholder={`e.g. 95 ${measurements.unit}`}
                  className="w-full bg-black border border-white/10 p-2.5 text-white outline-none focus:border-[#C9A227]"
                  value={measurements.chest}
                  onChange={(e) => setMeasurements({ ...measurements, chest: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-stone-300 mb-1">ወገብ (Waist) *</label>
                <input
                  type="number"
                  required
                  placeholder={`e.g. 80 ${measurements.unit}`}
                  className="w-full bg-black border border-white/10 p-2.5 text-white outline-none focus:border-[#C9A227]"
                  value={measurements.waist}
                  onChange={(e) => setMeasurements({ ...measurements, waist: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-stone-300 mb-1">ዳሌ (Hips) *</label>
                <input
                  type="number"
                  required
                  placeholder={`e.g. 100 ${measurements.unit}`}
                  className="w-full bg-black border border-white/10 p-2.5 text-white outline-none focus:border-[#C9A227]"
                  value={measurements.hips}
                  onChange={(e) => setMeasurements({ ...measurements, hips: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-stone-300 mb-1">ቁመት (Total Height) *</label>
                <input
                  type="number"
                  required
                  placeholder={`e.g. 165 ${measurements.unit}`}
                  className="w-full bg-black border border-white/10 p-2.5 text-white outline-none focus:border-[#C9A227]"
                  value={measurements.height}
                  onChange={(e) => setMeasurements({ ...measurements, height: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-stone-300 mb-1">ተጨማሪ ማብራሪያ (Special Fitting Notes)</label>
              <textarea
                rows={2}
                placeholder="ምሳሌ፡ የእጅ ርዝመት ረዘም እንዲልልኝ፣ የካባ ትከሻ..."
                className="w-full bg-black border border-white/10 p-2.5 text-xs text-white outline-none focus:border-[#C9A227] font-sans"
                value={measurements.notes}
                onChange={(e) => setMeasurements({ ...measurements, notes: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#C9A227] hover:bg-white text-black font-bold py-3.5 text-xs uppercase font-mono tracking-widest flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4" /> በልክህ/ሽ እንዲሰፋ እዘዝ (Submit Tailoring Spec)
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
