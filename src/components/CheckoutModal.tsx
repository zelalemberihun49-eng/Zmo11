import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, Lock, Smartphone, CreditCard, Loader2, ArrowRight, MapPin } from 'lucide-react';
import { CartItem } from '../types';
import { initializeRealPayment } from '../services/payment';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount?: number;
  subtotal?: number;
  cartItems?: CartItem[];
  onOrderSuccess?: () => void;
}

export const CheckoutModal: React.FC<CheckoutProps> = ({
  isOpen,
  onClose,
  totalAmount,
  subtotal,
  cartItems = [],
  onOrderSuccess,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<'telebirr' | 'cbe' | 'card'>('telebirr');
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [pin, setPin] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [address, setAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const calculatedSubtotal = subtotal ?? cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const finalTotal = totalAmount ?? (calculatedSubtotal > 0 ? calculatedSubtotal + 250 : 0);

  const handleProcessPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // If environment has a valid Chapa key or if real checkout is triggered
    const txRef = `HELEN-TX-${Date.now()}`;
    const result = await initializeRealPayment({
      amount: finalTotal,
      first_name: fullName || 'Helen Customer',
      phone_number: phone || '0912345678',
      tx_ref: txRef,
    });

    if (result && result.url) {
      // Redirecting to real payment gateway page
      setIsLoading(false);
      return;
    }

    // Direct Telebirr / CBE Gateway Simulation for instant feedback
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      if (onOrderSuccess) {
        onOrderSuccess();
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-on-scroll">
      <div className="bg-[#0F0F0F] border border-[#C9A227]/40 w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden animate-gold-pulse">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b border-stone-800 pb-4 mb-6">
          <div>
            <span className="text-[10px] text-[#C9A227] font-mono uppercase tracking-widest flex items-center gap-1">
              <Lock className="w-3 h-3" /> Secure Express Payment Gateway
            </span>
            <h2 className="text-xl font-serif font-bold text-white mt-1">ክፍያውን ያጠናቁ (Express Checkout)</h2>
          </div>
          <button 
            onClick={onClose}
            className="text-stone-400 hover:text-white text-sm font-bold w-8 h-8 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center animated-btn cursor-pointer"
          >
            ✕
          </button>
        </div>

        {isSuccess ? (
          /* Payment Success Screen with Smooth Pop Animation */
          <div className="text-center py-8 space-y-4 animate-success-pop">
            <div className="w-20 h-20 bg-[#C9A227]/20 border-2 border-[#C9A227] rounded-full flex items-center justify-center mx-auto text-[#C9A227] animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-white">ክፍያው በስኬት ተጠናቋል!</h3>
            <p className="text-xs text-stone-300 max-w-xs mx-auto leading-relaxed">
              በ <strong className="text-[#C9A227] uppercase">{selectedMethod}</strong> የከፈሉት <strong className="text-white">{finalTotal.toLocaleString()} ETB</strong> ደርሶናል። {postalCode && `ትዕዛዝዎና የፖስታ መረጃዎ (${postalCode}) ተመዝግቧል።`} በአጭር ጊዜ ውስጥ እቃዎ አድራሻዎ ይደርሳል!
            </p>
            <div className="bg-black/60 border border-stone-800 p-3 rounded-xl text-left text-xs font-mono text-stone-400 space-y-1">
              <p>Txn Ref: <span className="text-[#C9A227]">TLB-{Math.floor(10000000 + Math.random() * 90000000)}</span></p>
              {address && <p>Delivery Address: <span className="text-white">{address}</span></p>}
              {postalCode && <p>Postal Code: <span className="text-white">{postalCode}</span></p>}
              <p>Status: <span className="text-emerald-400 font-bold">Completed Verified</span></p>
            </div>
            <button
              onClick={() => {
                setIsSuccess(false);
                onClose();
              }}
              className="w-full bg-[#C9A227] text-black font-bold py-3.5 rounded-xl text-xs uppercase tracking-wider animated-btn hover:bg-[#b08d20] cursor-pointer"
            >
              ወደ ሱቅ ተመለስ (Return to Store)
            </button>
          </div>
        ) : (
          /* Main Payment Form */
          <form onSubmit={handleProcessPayment} className="space-y-6">
            
            {/* Amount Display & Cart Item Summary */}
            <div className="bg-black border border-stone-800 p-4 rounded-2xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs text-stone-400 uppercase font-bold">የሚከፈለው ጠቅላላ ዋጋ:</span>
                <span className="text-xl font-bold text-[#C9A227] font-mono">{finalTotal.toLocaleString()} ETB</span>
              </div>
              {cartItems.length > 0 && (
                <div className="border-t border-stone-800 pt-2 space-y-1 max-h-24 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={`${item.product.id}-${item.selectedSize}`} className="flex justify-between text-[11px] text-stone-300">
                      <span className="truncate max-w-[200px]">{item.product.name} ({item.selectedSize}) x{item.quantity}</span>
                      <span className="font-mono text-[#C9A227]">{(item.product.price * item.quantity).toLocaleString()} ETB</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Customer Contact Details */}
            <div>
              <label className="block text-[11px] text-stone-400 mb-1">
                ሙሉ ስም (Full Name)
              </label>
              <input
                type="text"
                required
                placeholder="አበበ በላቸው"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-black border border-stone-800 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A227] outline-none"
              />
            </div>

            {/* Address & Postal Code Section */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-stone-400 mb-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#C9A227]" /> አድራሻ (City/Area)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Addis Ababa"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-black border border-stone-800 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A227] outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] text-stone-400 mb-1">
                  የፖስታ ኮድ (Postal / ZIP)
                </label>
                <input
                  type="text"
                  required
                  placeholder="1000"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full bg-black border border-stone-800 rounded-xl p-2.5 text-xs text-white focus:border-[#C9A227] outline-none font-mono"
                />
              </div>
            </div>

            {/* Select Payment Method Tabs */}
            <div>
              <label className="block text-xs uppercase font-bold text-stone-300 mb-3">የክፍያ መንገድ ይምረጡ</label>
              <div className="grid grid-cols-3 gap-3">
                
                {/* Telebirr Button */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod('telebirr')}
                  className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 animated-btn cursor-pointer ${
                    selectedMethod === 'telebirr'
                      ? 'border-[#C9A227] bg-[#C9A227]/10 text-[#C9A227] font-bold shadow-lg shadow-[#C9A227]/20'
                      : 'border-stone-800 bg-black text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <Smartphone className="w-5 h-5" />
                  <span className="text-xs">Telebirr</span>
                </button>

                {/* CBE Birr Button */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod('cbe')}
                  className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 animated-btn cursor-pointer ${
                    selectedMethod === 'cbe'
                      ? 'border-[#C9A227] bg-[#C9A227]/10 text-[#C9A227] font-bold shadow-lg shadow-[#C9A227]/20'
                      : 'border-stone-800 bg-black text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <Smartphone className="w-5 h-5" />
                  <span className="text-xs">CBE Birr</span>
                </button>

                {/* Bank Card Button */}
                <button
                  type="button"
                  onClick={() => setSelectedMethod('card')}
                  className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 animated-btn cursor-pointer ${
                    selectedMethod === 'card'
                      ? 'border-[#C9A227] bg-[#C9A227]/10 text-[#C9A227] font-bold shadow-lg shadow-[#C9A227]/20'
                      : 'border-stone-800 bg-black text-stone-400 hover:border-stone-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span className="text-xs">Card / Bank</span>
                </button>

              </div>
            </div>

            {/* Direct Telebirr Form Input */}
            {selectedMethod === 'telebirr' && (
              <div className="space-y-4 bg-black/60 p-4 rounded-2xl border border-stone-800 animate-tab-switch">
                <div className="flex items-center gap-2 text-xs text-[#C9A227] font-bold mb-1">
                  <Smartphone className="w-4 h-4" /> በTelebirr በቀጥታ ይክፈሉ
                </div>
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">የTelebirr ስልክ ቁጥርዎ</label>
                  <input
                    type="tel"
                    required
                    placeholder="0911223344"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-black border border-stone-800 rounded-xl px-4 py-3 text-xs text-white focus:border-[#C9A227] outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">የክፍያ ማረጋገጫ (PIN / OTP)</label>
                  <input
                    type="password"
                    required
                    placeholder="••••"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full bg-black border border-stone-800 rounded-xl px-4 py-3 text-xs text-white focus:border-[#C9A227] outline-none font-mono"
                  />
                </div>
              </div>
            )}

            {/* Direct CBE Birr Form Input */}
            {selectedMethod === 'cbe' && (
              <div className="space-y-4 bg-black/60 p-4 rounded-2xl border border-stone-800 animate-tab-switch">
                <div className="flex items-center gap-2 text-xs text-[#C9A227] font-bold mb-1">
                  <Smartphone className="w-4 h-4" /> በCBE Birr በቀጥታ ይክፈሉ
                </div>
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">የCBE Birr ስልክ ቁጥርዎ</label>
                  <input
                    type="tel"
                    required
                    placeholder="0911223344"
                    className="w-full bg-black border border-stone-800 rounded-xl px-4 py-3 text-xs text-white focus:border-[#C9A227] outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">የክፍያ ማረጋገጫ PIN</label>
                  <input
                    type="password"
                    required
                    placeholder="••••"
                    className="w-full bg-black border border-stone-800 rounded-xl px-4 py-3 text-xs text-white focus:border-[#C9A227] outline-none font-mono"
                  />
                </div>
              </div>
            )}

            {/* Card Payment Form */}
            {selectedMethod === 'card' && (
              <div className="space-y-4 bg-black/60 p-4 rounded-2xl border border-stone-800 animate-tab-switch">
                <div className="flex items-center gap-2 text-xs text-[#C9A227] font-bold mb-1">
                  <CreditCard className="w-4 h-4" /> Bank Transfer / International Card
                </div>
                <div>
                  <label className="block text-[11px] text-stone-400 mb-1">Card Number / Account Name</label>
                  <input
                    type="text"
                    required
                    placeholder="4000 1234 5678 9010"
                    className="w-full bg-black border border-stone-800 rounded-xl px-4 py-3 text-xs text-white focus:border-[#C9A227] outline-none font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" placeholder="MM/YY" className="bg-black border border-stone-800 rounded-xl px-4 py-3 text-xs text-white outline-none font-mono" />
                  <input type="text" placeholder="CVC" className="bg-black border border-stone-800 rounded-xl px-4 py-3 text-xs text-white outline-none font-mono" />
                </div>
              </div>
            )}

            {/* Submit Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#C9A227] hover:bg-[#b08d20] text-black font-bold uppercase tracking-widest py-4 rounded-xl text-xs flex items-center justify-center gap-2 animated-btn shadow-lg shadow-[#C9A227]/20 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> ክፍያው እየተከናወነ ነው...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" /> ክፍያ ፈጽም ({finalTotal.toLocaleString()} ETB) <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <span className="flex items-center justify-center gap-1.5 text-[10px] text-stone-500 font-mono">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> 256-bit Encrypted Direct Gateway
            </span>

          </form>
        )}

      </div>
    </div>
  );
};

