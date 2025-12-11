import React from 'react';
import { ConversionResult } from '../types';
import { ExternalLink, Info } from 'lucide-react';

interface ResultCardProps {
  result: ConversionResult | null;
  isLoading: boolean;
  error: string | null;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="w-full p-8 bg-zinc-900 rounded-lg border border-zinc-800 flex flex-col items-center justify-center">
        <div className="h-4 bg-zinc-800 rounded w-1/3 mb-4 animate-pulse"></div>
        <div className="h-8 bg-zinc-800 rounded w-2/3 mb-2 animate-pulse"></div>
        <div className="h-4 bg-zinc-800 rounded w-1/2 animate-pulse"></div>
        <span className="mt-4 text-[#FFE600] font-medium text-sm flex items-center gap-2">
           <svg className="animate-spin h-4 w-4 text-[#FFE600]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
           Calculating...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-6 bg-red-900/20 rounded-lg border-l-4 border-red-500 text-red-200 flex items-start gap-3">
        <Info className="mt-1 flex-shrink-0 text-red-500" />
        <div>
          <h3 className="font-semibold text-white">Error</h3>
          <p className="text-sm opacity-90">{error}</p>
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="w-full bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="p-6">
        <div className="prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap font-sans text-base leading-relaxed text-zinc-100">
              {result.text}
            </div>
        </div>
      </div>
      
      {result.sources.length > 0 && (
        <div className="bg-zinc-950/50 p-4 border-t border-zinc-800">
          <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Info size={14} /> References
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.sources.map((source, idx) => (
              <a
                key={idx}
                href={source.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800 border border-zinc-700 rounded-md text-xs font-medium text-zinc-300 hover:text-[#FFE600] hover:border-[#FFE600] transition-colors"
              >
                <span className="truncate max-w-[150px]">{source.title}</span>
                <ExternalLink size={10} />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultCard;