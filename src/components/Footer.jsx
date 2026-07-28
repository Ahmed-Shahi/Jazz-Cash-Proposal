import React from 'react';
import { ArrowUp, ShieldCheck, ExternalLink } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07080A] text-gray-400 border-t border-gray-800/80 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Row: Brand & Scroll to Top */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-12 border-b border-gray-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D11919] to-[#E61C24] p-0.5 shadow-lg shadow-[#D11919]/20">
              <div className="w-full h-full bg-[#0B0C10] rounded-[10px] flex items-center justify-center font-black text-lg text-white">
                <span className="text-[#FFCC00]">J</span>
                <span className="text-[#E61C24]">C</span>
              </div>
            </div>
            <div>
              <span className="font-extrabold text-xl text-white tracking-tight leading-none block">
                Jazz<span className="text-[#E61C24]">Cash</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-gray-500 uppercase mt-0.5 block">
                MOBILINK MICROFINANCE BANK LIMITED
              </span>
            </div>
          </div>

          <button
            onClick={scrollToTop}
            className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-300 hover:text-white text-xs font-bold flex items-center gap-2 transition-all"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 text-[#E61C24]" />
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12 border-b border-gray-800/80">
          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">About MMBL</h4>
            <p className="text-xs leading-relaxed text-gray-400 mb-4">
              Mobilink Microfinance Bank Limited (MMBL) is Pakistan’s leading digital microfinance bank providing inclusive financial services to 60M+ customers nationwide.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 w-fit">
              <ShieldCheck className="w-4 h-4" />
              <span>SBP Licensed & Regulated</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5 text-xs font-medium">
              <li><a href="#about" className="hover:text-white transition-colors">Overview & Leadership</a></li>
              <li><a href="#financials" className="hover:text-white transition-colors">Investor Relations & Financials</a></li>
              <li><a href="#impact" className="hover:text-white transition-colors">ESG & Social Impact</a></li>
              <li><a href="#awards" className="hover:text-white transition-colors">Awards & Industry Recognition</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">Products</h4>
            <ul className="flex flex-col gap-2.5 text-xs font-medium">
              <li><a href="#products" className="hover:text-white transition-colors">JazzCash Mobile Wallet</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Savings & Deposits</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">MSME & Agri Loans</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Treasury Bills (T-Bills)</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">Governance & Legal</h4>
            <ul className="flex flex-col gap-2.5 text-xs font-medium">
              <li><a href="#governance" className="hover:text-white transition-colors">Risk & Transparency Disclosures</a></li>
              <li><a href="#governance" className="hover:text-white transition-colors">Capital Adequacy & SBP Policy</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact Helpline 051-111-124-124</a></li>
              <li>
                <a 
                  href="https://www.veon.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1 text-[#E61C24]"
                >
                  <span>VEON Global Site</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-500">
          <p>© 2026 Mobilink Microfinance Bank Limited (MMBL) • A VEON Company (NASDAQ: VEON)</p>
          <p>Licensed by State Bank of Pakistan under Microfinance Institutions Ordinance 2001</p>
        </div>

      </div>
    </footer>
  );
}
