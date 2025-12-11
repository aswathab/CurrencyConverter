import React from 'react';
import { Currency } from '../types';
import { ChevronDown } from 'lucide-react';

interface CurrencyInputProps {
  label: string;
  amount: number | string;
  selectedCurrency: string;
  currencies: Currency[];
  onAmountChange?: (val: string) => void;
  onCurrencyChange: (val: string) => void;
  readOnly?: boolean;
}

const CurrencyInput: React.FC<CurrencyInputProps> = ({
  label,
  amount,
  selectedCurrency,
  currencies,
  onAmountChange,
  onCurrencyChange,
  readOnly = false,
}) => {
  const currentCurrency = currencies.find(c => c.code === selectedCurrency);

  return (
    <div className="bg-zinc-900 p-4 rounded-none border-l-4 border-l-[#FFE600] border-y border-r border-zinc-800 shadow-sm focus-within:ring-1 focus-within:ring-[#FFE600] transition-all">
      <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-1">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
            readOnly={readOnly}
            placeholder="0.00"
            className={`w-full text-2xl font-bold text-white placeholder-zinc-600 outline-none bg-transparent ${readOnly ? 'cursor-default' : ''}`}
          />
        </div>
        
        <div className="relative">
          <select
            value={selectedCurrency}
            onChange={(e) => onCurrencyChange(e.target.value)}
            className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
          >
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} - {c.name}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-3 py-2 rounded-md transition-colors border border-zinc-700">
            <span className="text-xl">{currentCurrency?.flag}</span>
            <span className="font-semibold">{selectedCurrency}</span>
            <ChevronDown size={16} className="text-[#FFE600]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyInput;