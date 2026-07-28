import React from 'react';

const ITEMS = [
  '60M+ REGISTERED CUSTOMERS',
  '~300K AGENTS NATIONWIDE',
  '~600K REGISTERED MERCHANTS',
  '114 BUSINESS LOCATIONS',
  'BEST MICROFINANCE BANK 2024',
  'SBP LICENSED DIGITAL BANK',
  'PKR 185.4BN TOTAL ASSETS',
];

export default function TickerStrip() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div className="relative bg-[#0B0C10] border-y border-gray-800/80 overflow-hidden py-3.5">
      <div className="ticker-track flex items-center whitespace-nowrap w-max">
        {track.map((item, idx) => (
          <span key={idx} className="flex items-center">
            <span className="mx-6 text-xs sm:text-sm font-bold tracking-widest text-gray-200">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E61C24] shrink-0" />
          </span>
        ))}
      </div>
    </div>
  );
}
