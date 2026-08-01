import React from 'react';
import { MapPin, Phone, Send, MessageCircle, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-stone-800 text-stone-400 text-xs pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        
        {/* Brand Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full border border-[#C9A227] flex items-center justify-center bg-[#0F0F0F]">
              <span className="text-[#C9A227] font-serif font-bold text-sm tracking-wider">MO</span>
            </div>
            <div>
              <span className="font-serif text-lg font-bold text-white uppercase tracking-widest block">Helen</span>
              <span className="text-[8px] tracking-[0.2em] text-[#C9A227] block -mt-1 uppercase font-mono">Traditional Cloth</span>
            </div>
          </div>
          <p className="text-stone-400 text-xs leading-relaxed">
            Authentic handwoven Ethiopian luxury garments, royal bridal attire, Gondar suits, and custom Habesha Kemis tailoring.
          </p>
        </div>

        {/* Quick Collections */}
        <div>
          <h4 className="font-serif font-bold text-white uppercase tracking-widest mb-4 text-xs text-[#C9A227]">
            Collections
          </h4>
          <ul className="space-y-2.5">
            <li><button onClick={() => onNavigate('women')} className="hover:text-[#C9A227] transition-colors">Women Habesha Kemis</button></li>
            <li><button onClick={() => onNavigate('men')} className="hover:text-[#C9A227] transition-colors">Gondar Men's Suits</button></li>
            <li><button onClick={() => onNavigate('wedding')} className="hover:text-[#C9A227] transition-colors">Royal Bridal & Kaba</button></li>
            <li><button onClick={() => onNavigate('kids')} className="hover:text-[#C9A227] transition-colors">Kids Traditional</button></li>
          </ul>
        </div>

        {/* Corrected Shiro Meda Flagship Address */}
        <div>
          <h4 className="font-serif font-bold text-white uppercase tracking-widest mb-4 text-xs text-[#C9A227]">
            Shiro Meda Flagship
          </h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-stone-300">
              <MapPin className="w-4 h-4 text-[#C9A227] shrink-0 mt-0.5" />
              <span>Shiro Meda Cultural Mall, Shop #98, Addis Ababa, Ethiopia</span>
            </li>
            <li className="flex items-center gap-2 text-stone-300">
              <Phone className="w-4 h-4 text-[#C9A227] shrink-0" />
              <a href="tel:+251912172186" className="hover:text-[#C9A227] transition-colors">+251 91 217 2186</a>
            </li>
            <li className="flex gap-2 pt-2">
              <a href="https://t.me/helentraditional" target="_blank" rel="noreferrer" className="p-2 bg-stone-900 border border-stone-800 rounded-lg hover:border-[#C9A227] text-stone-300 hover:text-[#C9A227]">
                <Send className="w-3.5 h-3.5" />
              </a>
              <a href="https://wa.me/251912172186" target="_blank" rel="noreferrer" className="p-2 bg-stone-900 border border-stone-800 rounded-lg hover:border-[#C9A227] text-stone-300 hover:text-[#C9A227]">
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>

        {/* Verified Payment Gateways */}
        <div>
          <h4 className="font-serif font-bold text-white uppercase tracking-widest mb-4 text-xs text-[#C9A227]">
            Verified Gateways
          </h4>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-3 py-1.5 bg-stone-900 border border-stone-800 rounded text-[11px] text-stone-300 font-mono">Telebirr</span>
            <span className="px-3 py-1.5 bg-stone-900 border border-stone-800 rounded text-[11px] text-stone-300 font-mono">CBE Birr</span>
            <span className="px-3 py-1.5 bg-stone-900 border border-stone-800 rounded text-[11px] text-stone-300 font-mono">Abyssinia</span>
            <span className="px-3 py-1.5 bg-stone-900 border border-stone-800 rounded text-[11px] text-stone-300 font-mono">Visa / Mastercard</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" /> 100% Encrypted Transactions
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-stone-900 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-stone-500 text-[11px]">
        <p>© 2026 Helen Traditional Cloth Shop. All rights reserved.</p>
        <div className="flex gap-4">
          <button onClick={() => onNavigate('support')} className="hover:text-stone-300">Track & Policy</button>
          <button onClick={() => onNavigate('admin')} className="hover:text-stone-300">Staff Portal Login</button>
          <button onClick={() => onNavigate('vendor')} className="hover:text-stone-300">Merchant Center</button>
        </div>
      </div>
    </footer>
  );
};
