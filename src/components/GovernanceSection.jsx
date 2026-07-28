import React, { useEffect, useState } from 'react';
import { ShieldCheck, ChevronDown, Download, CheckCircle, AlertTriangle, Lock } from 'lucide-react';
import { apiService } from '../services/api';

export default function GovernanceSection() {
  const [govData, setGovData] = useState(null);
  const [openAccordion, setOpenAccordion] = useState('netloss');

  useEffect(() => {
    apiService.getGovernanceData().then(data => setGovData(data));
  }, []);

  if (!govData) return null;

  return (
    <section id="governance" className="py-24 bg-[#0B0C10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[#E61C24] font-extrabold text-sm tracking-widest uppercase mb-2 block">
            — {govData.headerTag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {govData.title}
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl">
            {govData.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Accordion Column (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {govData.risks.map((risk) => {
              const isOpen = openAccordion === risk.id;

              return (
                <div
                  key={risk.id}
                  className={`glass-panel rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen ? 'border-[#D11919]/60 bg-gray-900/90' : 'border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <button
                    onClick={() => setOpenAccordion(isOpen ? null : risk.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase border ${risk.levelColor}`}>
                        {risk.riskLevel}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {risk.title}
                      </h3>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#E61C24]' : ''
                    }`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-300 leading-relaxed border-t border-gray-800/80 animate-in fade-in">
                      {risk.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Panel: Governance Gauge & Downloads (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Equity Ratio Gauge Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-gray-800 bg-gradient-to-br from-[#111827] to-[#0B0C10]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                  CAPITAL RATIO GAUGE
                </span>
                <Lock className="w-4 h-4 text-[#E61C24]" />
              </div>

              <div className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-2">
                {govData.equityRatio}
                <span className="text-sm font-semibold text-gray-400 ml-2">Equity-to-Assets</span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 rounded-full bg-gray-800 overflow-hidden mb-4">
                <div className="h-full bg-gradient-to-r from-[#D11919] to-[#E61C24] rounded-full w-[51%]" />
              </div>

              <p className="text-xs text-gray-400 leading-relaxed">
                Equity buffer of PKR 9.4B supporting PKR 185.4B total assets portfolio.
              </p>
            </div>

            {/* SBP Regulatory Checklist Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-gray-800">
              <h3 className="text-base font-extrabold text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#10B981]" />
                Regulatory Compliance Standing
              </h3>

              <div className="flex flex-col gap-3 mb-6">
                {govData.regulatoryChecklist.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <a
                href="https://www.veon.com/newsroom/press-releases/veon-files-its-2024-annual-report-on-form-20-f"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm border border-gray-700/80 flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                <Download className="w-4 h-4 text-[#E61C24]" />
                <span>View Annual Report (FY2024)</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
