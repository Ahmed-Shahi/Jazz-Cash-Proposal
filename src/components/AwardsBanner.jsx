import React, { useEffect, useState } from 'react';
import { Trophy, Award } from 'lucide-react';
import { apiService } from '../services/api';

export default function AwardsBanner() {
  const [awards, setAwards] = useState([]);

  useEffect(() => {
    apiService.getAwardsData().then(data => setAwards(data));
  }, []);

  if (!awards.length) return null;

  return (
    <section id="awards" className="relative bg-gradient-to-r from-[#B51313] via-[#D11919] to-[#E61C24] py-8 shadow-2xl border-y border-[#E61C24]/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center divide-y md:divide-y-0 md:divide-x divide-white/20">
          
          {/* Award 1 */}
          <div className="flex items-center gap-4 py-2 md:py-0 md:pr-8">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-yellow-300 shrink-0 shadow-lg">
              <Trophy className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-extrabold tracking-widest text-white/80 uppercase">RECOGNITION</span>
              <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                {awards[0]?.title}
              </h3>
              <p className="text-sm font-semibold text-yellow-200 mt-0.5">
                {awards[0]?.subtitle}
              </p>
            </div>
          </div>

          {/* Award 2 */}
          <div className="flex items-center gap-4 pt-4 md:pt-0 md:pl-8">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-yellow-300 shrink-0 shadow-lg">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-extrabold tracking-widest text-white/80 uppercase">EXCELLENCE AWARD</span>
              <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                {awards[1]?.title}
              </h3>
              <p className="text-sm font-semibold text-yellow-200 mt-0.5">
                {awards[1]?.subtitle}
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
