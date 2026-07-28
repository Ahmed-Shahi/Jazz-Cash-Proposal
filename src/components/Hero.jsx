import React, { useEffect, useState } from 'react';
import { ArrowRight, ShieldCheck, Users, Store, Building2, Smartphone } from 'lucide-react';
import { apiService } from '../services/api';
import jazzcashBuilding from '../assets/jazzcash-building.jpg';

export default function Hero() {
  const [heroData, setHeroData] = useState(null);

  useEffect(() => {
    apiService.getHeroData().then(data => setHeroData(data));
  }, []);

  if (!heroData) {
    return <div className="min-h-screen bg-[#0B0C10] flex items-center justify-center text-gray-500">Loading Hero...</div>;
  }

  const statIcons = [Users, Store, Building2, Smartphone];

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 bg-[#0B0C10] flex items-center overflow-hidden">
      
      {/* Building Photo Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${jazzcashBuilding})` }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 40%, rgba(209, 25, 25, 0.12) 0%, transparent 60%), linear-gradient(to bottom, rgba(11,12,16,0.55) 0%, rgba(11,12,16,0.88) 55%, #0B0C10 100%)`
        }}
      />

      {/* Background Decorative Lighting Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D11919]/15 rounded-full blur-[140px] pointer-events-none -mr-40 -mt-20" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-[#E61C24]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-4xl">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D11919]/15 border border-[#D11919]/30 text-[#E61C24] text-xs sm:text-sm font-bold tracking-wider uppercase mb-8 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#E61C24]" />
            <span>{heroData.badge}</span>
          </div>

          {/* Headline */}
          <h1 style={{color: "white"}} className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1] mb-6">
            Banking for the{' '}
            <span className="text-[#E61C24] relative inline-block">
              60 million+
              <span className="absolute bottom-1 left-0 w-full h-1.5 bg-[#E61C24]/40 rounded-full"></span>
            </span>{' '}
            who were told <span style={{color: "white"}} className="italic text-gray-200">"not for you."</span>
          </h1>

          {/* Subtitle */}
          <p style={{color: "white"}} className="text-lg sm:text-xl text-gray-300 font-medium mb-10 max-w-2xl leading-relaxed">
            {heroData.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-16">
            <a
              href="#products"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#D11919] to-[#E61C24] hover:from-[#B51313] hover:to-[#D11919] text-white font-bold text-base shadow-xl shadow-[#D11919]/30 hover:shadow-[#D11919]/50 hover:-translate-y-0.5 transition-all flex items-center gap-2 group"
            >
              <span>Explore Products</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#financials"
              className="px-8 py-4 rounded-xl bg-gray-900/80 hover:bg-gray-800 text-gray-200 hover:text-white font-semibold text-base border border-gray-700/80 backdrop-blur-md hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              <span>Investor Relations</span>
              <ArrowRight className="w-4 h-4 text-gray-400" />
            </a>
          </div>
        </div>

        {/* 4 Stats Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-gray-800/80">
          {heroData.stats.map((stat, idx) => {
            const Icon = statIcons[idx % statIcons.length];
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-gray-800/80 hover:border-[#D11919]/50 transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight group-hover:text-[#E61C24] transition-colors">
                    {stat.value}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#D11919]/10 border border-[#D11919]/20 flex items-center justify-center text-[#E61C24] group-hover:bg-[#D11919] group-hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-gray-200 mb-1">{stat.label}</h3>
                <p className="text-xs text-gray-400 font-medium">{stat.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
