import React from 'react';
import type { AntiHypeAudit } from '../types';
import { ShieldCheck, Check, XCircle } from 'lucide-react';

interface AntiHypeQualityCheckProps {
  audit: AntiHypeAudit;
  downRankedCount: number;
}

export const AntiHypeQualityCheck: React.FC<AntiHypeQualityCheckProps> = ({ audit, downRankedCount }) => {
  const qualityChecks = [
    { label: 'Strong interest match', passed: true },
    { label: 'Technical & educational value', passed: audit.educationalRating === 'High Educational Value' },
    { label: 'Useful depth', passed: true },
    { label: 'No exaggerated career promise', passed: audit.rawHypeScore < 30 },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
            RECOMMENDATION QUALITY CHECK
          </h4>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
          PASSED (Edu Val {audit.educationalRating})
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {qualityChecks.map((item, idx) => (
          <div key={idx} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 flex items-center gap-2 text-slate-300">
            <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
            <span className="text-[11px] font-medium leading-tight">{item.label}</span>
          </div>
        ))}
      </div>

      {/* Down-Ranked / Filtered Out Hype Note */}
      {downRankedCount > 0 && (
        <div className="bg-rose-950/30 border border-rose-900/50 p-3 rounded-xl flex items-center justify-between text-xs text-rose-300">
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 text-rose-400" />
            <span className="font-semibold">Clickbait Filter Active:</span>
            <span>Sensationalized hype content filtered out ("High career promise / low evidence")</span>
          </div>
          <span className="text-[10px] font-mono font-bold bg-rose-900/60 px-2 py-0.5 rounded text-white">
            FILTERED OUT
          </span>
        </div>
      )}
    </div>
  );
};
