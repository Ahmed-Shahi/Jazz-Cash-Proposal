import React, { useEffect, useState } from 'react';
import { Building, ShieldCheck, Globe, MapPin, User, PhoneCall, GitBranch, ArrowDown } from 'lucide-react';
import { apiService } from '../services/api';
import jazzcashBuilding from '../assets/jazzcash-building.jpg';

export default function AboutSection() {
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    apiService.getAboutData().then(data => setAboutData(data));
  }, []);

  if (!aboutData) return null;

  const iconsMap = [Building, ShieldCheck, Globe, MapPin, User, PhoneCall];

  return (
    <section id="about" className="py-24 bg-[#0B0C10] relative overflow-hidden">

      {/* Building Photo Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${jazzcashBuilding})` }}
      />
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/40 to-[#0B0C10]/70" />

      {/* Glow Effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D11919]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[#E61C24] font-extrabold text-sm tracking-widest uppercase mb-2 block">
            — {aboutData.headerTag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {aboutData.title}
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            {aboutData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Key Facts Grid (7 Cols on desktop) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutData.keyFacts.map((fact, idx) => {
              const Icon = iconsMap[idx % iconsMap.length];
              return (
                <div
                  key={idx}
                  className="glass-panel p-5 rounded-2xl border border-gray-800/80 hover:border-[#D11919]/40 transition-all duration-300 group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#D11919]/10 border border-[#D11919]/20 flex items-center justify-center text-[#E61C24] group-hover:bg-[#D11919] group-hover:text-white transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {fact.label}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white mb-1">
                    {fact.value}
                  </h4>
                  <p className="text-xs text-gray-400 font-medium">
                    {fact.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Ownership & Hierarchy Tree Card (5 Cols on desktop) */}
          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl border border-gray-800 relative bg-gradient-to-b from-[#111827] to-[#0B0C10]">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-[#E61C24]" />
                <h3 className="text-lg font-extrabold text-white">Corporate Structure</h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#D11919]/20 text-[#E61C24] border border-[#D11919]/30">
                VEON Group
              </span>
            </div>

            {/* Tree Flow */}
            <div className="flex flex-col gap-3 relative">
              
              {/* Node 1 */}
              <div className="p-4 rounded-xl bg-gray-900/90 border border-gray-700/80 text-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">ULTIMATE PARENT</span>
                <span className="text-sm font-extrabold text-white">{aboutData.hierarchy.parent}</span>
              </div>

              <div className="flex justify-center text-[#E61C24]">
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </div>

              {/* Node 2 */}
              <div className="p-4 rounded-xl bg-gray-900/90 border border-gray-700/80 text-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">HOLDING COMPANY</span>
                <span className="text-sm font-semibold text-gray-200">{aboutData.hierarchy.holding}</span>
              </div>

              <div className="flex justify-center text-[#E61C24]">
                <ArrowDown className="w-4 h-4" />
              </div>

              {/* Node 3 */}
              <div className="p-4 rounded-xl bg-[#D11919]/20 border border-[#D11919]/50 text-center">
                <span className="text-[10px] font-bold text-[#E61C24] uppercase tracking-wider block">OPERATING BANK</span>
                <span className="text-base font-extrabold text-white">{aboutData.hierarchy.subsidiary}</span>
              </div>

              <div className="flex justify-center text-[#E61C24]">
                <ArrowDown className="w-4 h-4" />
              </div>

              {/* Node 4 */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#D11919] to-[#E61C24] text-center shadow-lg shadow-[#D11919]/30">
                <span className="text-[10px] font-extrabold text-white/80 uppercase tracking-wider block">DIGITAL BANKING BRAND</span>
                <span className="text-base font-black text-white">{aboutData.hierarchy.brand}</span>
              </div>

            </div>

            {/* Revenue Highlight Footer */}
            <div className="mt-6 p-3.5 rounded-xl bg-gray-900/80 border border-gray-800 text-xs text-gray-300 text-center font-medium">
              💡 {aboutData.hierarchy.revenueHighlight}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
