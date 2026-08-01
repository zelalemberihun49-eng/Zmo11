import React from 'react';
import { Globe } from 'lucide-react';

interface CurrencySwitcherProps {
  currentCurrency?: 'ETB' | 'USD' | 'EUR';
  onCurrencyChange?: (currency: 'ETB' | 'USD' | 'EUR') => void;
}

export const CurrencySwitcher: React.FC<CurrencySwitcherProps> = ({
  currentCurrency = 'ETB',
  onCurrencyChange,
}) => {
  return (
    <div className="flex items-center gap-1.5 bg-stone-900 border border-stone-800 px-2.5 py-1 text-[11px] text-stone-300 font-mono">
      <Globe className="w-3.5 h-3.5 text-[#C9A227]" />
      <select
        value={currentCurrency}
        onChange={(e) => onCurrencyChange?.(e.target.value as 'ETB' | 'USD' | 'EUR')}
        className="bg-transparent text-[#C9A227] font-bold outline-none cursor-pointer"
      >
        <option value="ETB" className="bg-black text-white">ETB (ብር)</option>
        <option value="USD" className="bg-black text-white">USD ($)</option>
        <option value="EUR" className="bg-black text-white">EUR (€)</option>
      </select>
    </div>
  );
};
