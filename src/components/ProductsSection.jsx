import React, { useEffect, useState } from 'react';
import { 
  Smartphone, PiggyBank, Landmark, CreditCard, Building2, ShieldCheck, TrendingUp, CheckCircle2, ArrowRight, Sparkles 
} from 'lucide-react';
import { apiService } from '../services/api';

export default function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    apiService.getProductsData().then(data => setProducts(data));
  }, []);

  if (!products.length) return null;

  const activeProduct = products[activeTab] || products[0];

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Smartphone': return Smartphone;
      case 'PiggyBank': return PiggyBank;
      case 'Landmark': return Landmark;
      case 'CreditCard': return CreditCard;
      case 'Building2': return Building2;
      case 'ShieldCheck': return ShieldCheck;
      case 'TrendingUp': return TrendingUp;
      default: return Smartphone;
    }
  };

  const ActiveIcon = getIcon(activeProduct.iconName);

  return (
    <section id="products" className="py-24 bg-[#0B0C10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[#E61C24] font-extrabold text-sm tracking-widest uppercase mb-2 block">
            — WHAT WE OFFER
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Products & Services
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl">
            Explore our comprehensive suite of digital financial solutions tailored for retail customers, businesses, and rural communities.
          </p>
        </div>

        {/* 2-Column Interactive Master-Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Vertical Tab Menu (5 cols) */}
          <div className="lg:col-span-5 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 custom-scrollbar">
            {products.map((item, idx) => {
              const Icon = getIcon(item.iconName);
              const isActive = activeTab === idx;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left px-5 py-4 rounded-2xl transition-all duration-300 flex items-center justify-between gap-4 shrink-0 lg:shrink border ${
                    isActive
                      ? 'bg-gradient-to-r from-[#D11919] to-[#E61C24] text-white border-[#E61C24] shadow-xl shadow-[#D11919]/25 scale-[1.01]'
                      : 'glass-panel text-gray-300 border-gray-800/80 hover:bg-gray-800/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isActive ? 'bg-white/20 text-white' : 'bg-gray-800 text-gray-300'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-sm sm:text-base tracking-tight whitespace-nowrap">
                      {item.title}
                    </span>
                  </div>

                  {item.isNew && (
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 ${
                      isActive ? 'bg-white text-[#D11919]' : 'bg-[#E61C24] text-white animate-pulse'
                    }`}>
                      <Sparkles className="w-3 h-3" />
                      NEW
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Product Dynamic Spec Showcase (7 cols) */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-10 rounded-3xl border border-gray-800 bg-gradient-to-br from-[#111827] via-[#0B0C10] to-[#111827] relative overflow-hidden">
            
            {/* Header / Badge */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#D11919] text-white flex items-center justify-center shadow-lg shadow-[#D11919]/30">
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white">
                    {activeProduct.title}
                  </h3>
                  <span className="text-xs font-semibold text-[#E61C24]">
                    {activeProduct.tagline}
                  </span>
                </div>
              </div>

              <span className="px-3.5 py-1 rounded-full bg-gray-800 border border-gray-700 text-xs font-bold text-gray-300">
                {activeProduct.stats}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
              {activeProduct.description}
            </p>

            {/* Key Features List */}
            <div className="mb-8">
              <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-4">
                KEY HIGHLIGHTS & CAPABILITIES
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProduct.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5 p-3 rounded-xl bg-gray-900/60 border border-gray-800/80">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-gray-200">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Footer */}
            <div className="pt-6 border-t border-gray-800 flex items-center justify-between">
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl bg-[#D11919] hover:bg-[#B51313] text-white font-bold text-sm shadow-lg shadow-[#D11919]/20 hover:shadow-[#D11919]/40 transition-all flex items-center gap-2"
              >
                <span>Learn More & Apply</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <span className="text-xs text-gray-500 font-medium hidden sm:inline">
                State Bank of Pakistan Regulated
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
