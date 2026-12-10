import React from 'react';
import { Clock, Globe, TrendingUp, Activity } from 'lucide-react';
import { IMPACT_STATS } from '../data/portfolioData';

const ICON_MAP = {
  Clock,
  Globe,
  TrendingUp,
  Activity,
};

export default function ImpactMarqueeAndStats() {
  return (
    <section id="metrics" className="border-b border-[#E4E4E7] bg-white py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {IMPACT_STATS.map((stat, index) => {
            const Icon = ICON_MAP[stat.icon] || Activity;
            return (
              <div
                key={stat.label}
                className={`min-card min-card-hover p-5 flex flex-col justify-between relative overflow-hidden ${
                  stat.highlight
                    ? 'bg-gradient-to-br from-emerald-50/80 via-white to-white border-emerald-200/90'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                      stat.highlight
                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                        : 'bg-[#FAFAFA] border-[#E4E4E7] text-[#111113]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Mini decorative SVG sparkline / visual accent */}
                  {index === 2 && (
                    <svg className="w-16 h-7" viewBox="0 0 64 28" aria-hidden="true">
                      <path
                        d="M2 24 C14 22, 22 15, 34 13 C45 11, 52 5, 62 3"
                        fill="none"
                        stroke="#059669"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <circle cx="62" cy="3" r="2.5" fill="#059669" />
                    </svg>
                  )}
                  {index === 3 && (
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="w-1.5 h-3 rounded-full bg-emerald-300" />
                      <span className="w-1.5 h-4 rounded-full bg-emerald-400" />
                      <span className="w-1.5 h-5 rounded-full bg-emerald-500" />
                      <span className="w-1.5 h-6 rounded-full bg-emerald-600" />
                    </div>
                  )}
                </div>

                <div>
                  <div className="font-display font-bold text-3xl text-[#111113] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-[#111113] mt-2">
                    {stat.label}
                  </div>
                  <div className="text-xs text-[#71717A] mt-0.5">{stat.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
