import React, { useState, useCallback } from 'react';
import { ArrowRightLeft, TrendingUp, ArrowRight } from 'lucide-react';
import { CURRENCIES } from './constants';
import CurrencyInput from './components/CurrencyInput';
import ResultCard from './components/ResultCard';
import { convertCurrencyWithGemini } from './services/geminiService';
import { ConversionResult } from './types';

function App() {
  const [amount, setAmount] = useState<string>('1');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('EUR');
  
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    // Reset result on swap to avoid confusion
    setResult(null);
  };

  const handleConvert = useCallback(async () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await convertCurrencyWithGemini(numAmount, fromCurrency, toCurrency);
      setResult(data);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  }, [amount, fromCurrency, toCurrency]);

  return (
    <div className="min-h-screen bg-black flex flex-col font-sans text-white">
      {/* Header */}
      <header className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-white tracking-tight">
              Currency Calculator
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-zinc-400">
            <span className="flex items-center gap-2 px-3 py-1 bg-zinc-800 rounded-sm border border-zinc-700">
               <TrendingUp size={14} className="text-[#FFE600]" /> Live Market Data
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col items-center">
        
        <div className="text-center mb-12 space-y-4 max-w-2xl">
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Building a better <br/>
            <span className="text-[#FFE600]">financial world.</span>
          </h2>
          <p className="text-zinc-400 text-lg">
            Access real-time currency conversion rates and market insights powered by advanced AI.
          </p>
        </div>

        <div className="w-full max-w-3xl bg-zinc-900 rounded-none border-t-4 border-t-[#FFE600] border-x border-b border-zinc-800 p-6 sm:p-10 space-y-8 shadow-2xl shadow-black">
          
          <div className="flex flex-col sm:flex-row items-center gap-4 relative">
            
            {/* From Input */}
            <div className="flex-1 w-full">
               <CurrencyInput
                  label="From"
                  amount={amount}
                  selectedCurrency={fromCurrency}
                  currencies={CURRENCIES}
                  onAmountChange={setAmount}
                  onCurrencyChange={setFromCurrency}
               />
            </div>

            {/* Swap Button */}
            <div className="z-10 -my-2 sm:my-0">
              <button
                onClick={handleSwap}
                className="bg-zinc-800 p-3 rounded-full border border-zinc-700 hover:border-[#FFE600] hover:text-[#FFE600] transition-all hover:rotate-180 duration-300 group"
                aria-label="Swap currencies"
              >
                <ArrowRightLeft size={20} className="text-zinc-400 group-hover:text-[#FFE600]" />
              </button>
            </div>

            {/* To Input */}
            <div className="flex-1 w-full">
              <CurrencyInput
                  label="To"
                  amount={loading ? "..." : (result ? "---" : "")} 
                  selectedCurrency={toCurrency}
                  currencies={CURRENCIES}
                  onCurrencyChange={setToCurrency}
                  readOnly={true}
               />
            </div>
          </div>

          {/* Convert Button */}
          <button
            onClick={handleConvert}
            disabled={loading}
            className="w-full py-4 px-6 bg-[#FFE600] hover:bg-[#E6CF00] active:bg-[#CCB800] disabled:opacity-70 disabled:cursor-not-allowed text-black font-bold text-lg rounded-sm transition-all flex items-center justify-center gap-2 group"
          >
            {loading ? 'Processing...' : 'Calculate Conversion'}
            {!loading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
          </button>

          {/* Result Display */}
          <div className="border-t border-zinc-800 pt-6">
             <ResultCard result={result} isLoading={loading} error={error} />
          </div>
          
        </div>

        <div className="mt-12 flex flex-col items-center gap-2">
            <p className="text-xs text-zinc-500 max-w-lg text-center">
            The data presented is for informational purposes only. EY does not guarantee the accuracy of exchange rates provided by third-party AI services.
            </p>
            <div className="h-1 w-20 bg-[#FFE600] mt-4"></div>
        </div>

      </main>
    </div>
  );
}

export default App;