import React, { useEffect, useState } from 'react';
import { Users, Briefcase, ShieldCheck, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import { apiService } from '../services/api';

export default function ImpactSection() {
  const [impactData, setImpactData] = useState(null);

  useEffect(() => {
    apiService.getImpactData().then(data => setImpactData(data));
  }, []);

  if (!impactData) return null;

  const iconMap = [Users, Briefcase, ShieldCheck, TrendingUp];

  return (
    <section id="impact" className="py-24 bg-[#0B0C10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[#E61C24] font-extrabold text-sm tracking-widest uppercase mb-2 block">
            — {impactData.headerTag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {impactData.title}
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl">
            {impactData.subtitle}
          </p>
        </div>

        {/* 2x2 Challenge vs Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {impactData.items.map((item, idx) => {
            const Icon = iconMap[idx % iconMap.length];
            return (
              <div
                key={idx}
                className="glass-panel p-6 sm:p-8 rounded-3xl border border-gray-800 hover:border-[#D11919]/50 transition-all duration-300 relative group overflow-hidden"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#D11919]/15 border border-[#D11919]/30 flex items-center justify-center text-[#E61C24] group-hover:bg-[#D11919] group-hover:text-white transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-gray-400 bg-gray-900/80 px-3 py-1 rounded-full border border-gray-800">
                    Case #{idx + 1}
                  </span>
                </div>

                {/* Challenge */}
                <div className="mb-6 p-4 rounded-2xl bg-gray-900/70 border border-gray-800">
                  <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1.5">
                    <AlertCircle className="w-4 h-4" />
                    <span>The Challenge</span>
                  </div>
                  <h3 className="text-base font-extrabold text-white mb-1">
                    {item.challengeTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {item.challengeDesc}
                  </p>
                </div>

                {/* Solution */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-[#D11919]/15 to-[#E61C24]/10 border border-[#D11919]/40">
                  <div className="flex items-center gap-2 text-[#10B981] text-xs font-bold uppercase tracking-wider mb-1.5">
                    <CheckCircle className="w-4 h-4" />
                    <span>JazzCash Solution</span>
                  </div>
                  <h3 className="text-lg font-black text-white mb-1">
                    {item.solutionTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                    {item.solutionDesc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
