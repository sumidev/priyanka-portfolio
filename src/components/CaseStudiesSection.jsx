import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  X,
  CheckSquare,
  Target,
  Sparkles,
  ShoppingBag,
  SearchCheck,
  MapPin,
  Star,
  CheckCircle2,
  Gauge,
  MessageSquare,
} from 'lucide-react';
import { CASE_STUDIES } from '../data/portfolioData';

const ICON_MAP = {
  ShoppingBag,
  SearchCheck,
  Sparkles,
  MapPin,
};

function CaseVisualPreview({ studyId }) {
  if (studyId === 'shopify-gmc') {
    return (
      <div className="rounded-xl bg-gradient-to-br from-amber-50/90 via-white to-emerald-50/70 border border-[#E4E4E7] p-3.5 mb-4">
        <div className="bg-white border border-[#E4E4E7] rounded-lg p-3 shadow-2xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono text-[#71717A]">Rich Snippet · GMC Feed</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[10px] font-semibold border border-emerald-200">
              <CheckCircle2 className="w-3 h-3" />
              98% Approved
            </span>
          </div>
          <div className="text-xs font-semibold text-[#111113]">
            Shopify Product Listing · JSON-LD Valid
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#52525B]">
            <span className="inline-flex items-center gap-1 text-amber-500 font-medium">
              <Star className="w-3 h-3 fill-amber-400" />
              4.8 <span className="text-[#71717A]">(142 reviews)</span>
            </span>
            <span className="font-mono font-semibold text-emerald-700">+38% Product Clicks</span>
          </div>
        </div>
      </div>
    );
  }

  if (studyId === 'technical-recovery') {
    return (
      <div className="rounded-xl bg-gradient-to-br from-sky-50/90 via-white to-zinc-50 border border-[#E4E4E7] p-3.5 mb-4">
        <div className="bg-white border border-[#E4E4E7] rounded-lg p-3 shadow-2xs space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#52525B]">
              <Gauge className="w-3.5 h-3.5 text-sky-600" />
              Screaming Frog &amp; CWV
            </span>
            <span className="font-mono text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              180+ Fixed
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#71717A]">
              <span>Index Health</span>
              <span className="text-[#111113] font-semibold">97% Valid</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-zinc-100 overflow-hidden">
              <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (studyId === 'aeo-community') {
    return (
      <div className="rounded-xl bg-gradient-to-br from-violet-50/80 via-white to-emerald-50/60 border border-[#E4E4E7] p-3.5 mb-4">
        <div className="bg-white border border-[#E4E4E7] rounded-lg p-3 shadow-2xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-violet-700">
              <Sparkles className="w-3 h-3" />
              AI Overview Citation
            </span>
            <span className="font-mono text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              15+ Keywords
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-orange-50 text-orange-700 border border-orange-200/80 font-mono text-[10px]">
              <MessageSquare className="w-2.5 h-2.5" />
              Reddit
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200/80 font-mono text-[10px]">
              Quora
            </span>
            <span className="font-mono text-[10px] text-[#71717A] ml-auto">3.2x Mentions</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 border border-[#E4E4E7] p-3.5 mb-4">
      <div className="bg-white border border-[#E4E4E7] rounded-lg p-3 shadow-2xs space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-mono font-medium text-[#111113]">
            <MapPin className="w-3 h-3 text-emerald-600" />
            Google Business Profile
          </span>
          <span className="font-mono text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            Top 3 Map Pack
          </span>
        </div>
        <div className="flex items-center justify-between text-[11px] text-[#52525B]">
          <span>35+ Intent Briefs</span>
          <span className="font-mono font-semibold text-emerald-700">+45% GBP Actions</span>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudiesSection({ onSelectEngagement }) {
  const [filter, setFilter] = useState('All');
  const [activeCase, setActiveCase] = useState(null);

  useEffect(() => {
    if (!activeCase) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCase]);

  const categories = ['All', 'eCommerce SEO', 'Technical SEO', 'AEO & Off-Page', 'Local & Content'];

  const filteredCases =
    filter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  return (
    <section id="work" className="border-b border-[#E4E4E7] bg-white py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-700">
              02 // Proof of Work
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111113] mt-1.5">
              Realistic Results,{' '}
              <span className="font-serif-accent italic font-normal text-emerald-700 text-[1.08em]">
                Built Step-by-Step.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] max-w-2xl mt-2">
              Representative client engagements aligned with my CV scopes—grounded metrics without vanity inflation.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#111113] text-white border-[#111113]'
                      : 'bg-[#FAFAFA] text-[#52525B] border-[#E4E4E7] hover:border-[#D4D4D8] hover:text-[#111113]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Visual Case Study Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredCases.map((study) => {
            const Icon = ICON_MAP[study.icon] || SearchCheck;
            return (
              <article
                key={study.id}
                onClick={() => setActiveCase(study)}
                className="min-card min-card-hover p-6 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-[#F4F4F5] flex items-center justify-center text-[#111113] group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-xs font-medium text-[#52525B]">
                        {study.category}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#71717A]">{study.scopeLabel}</span>
                  </div>

                  {/* Bespoke Visual Preview Card */}
                  <CaseVisualPreview studyId={study.id} />

                  <h3 className="font-display font-bold text-xl text-[#111113] leading-snug mb-2 group-hover:text-emerald-700 transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed mb-5">
                    {study.summary}
                  </p>

                  {/* 2x2 Metrics */}
                  <div className="grid grid-cols-2 gap-2.5 mb-5">
                    {study.metrics.map((m) => (
                      <div key={m.label} className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-3">
                        <div className="font-display font-bold text-xl text-[#111113]">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-[#71717A] mt-0.5 leading-tight">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {study.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-0.5 rounded-full bg-[#F4F4F5] text-[11px] font-medium text-[#52525B]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#111113] group-hover:text-emerald-700 inline-flex items-center gap-1 shrink-0">
                    Inspect
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Interview Walkthrough Strip */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#FAFAFA] via-white to-emerald-50/40 border border-[#E4E4E7] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#52525B]">
            <strong className="font-semibold text-[#111113]">Live Walkthroughs:</strong> Full GSC, GA4 &amp; Screaming Frog audit workflows available during interviews or discovery calls.
          </p>
          <button
            type="button"
            onClick={() => onSelectEngagement('fulltime', 'Walkthrough / Technical Interview')}
            className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1 shrink-0 cursor-pointer"
          >
            Request Walkthrough
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Case Study Breakdown Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="bg-white border border-[#E4E4E7] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E7] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-[#71717A]">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-200">
                  {activeCase.category}
                </span>
                <span className="hidden sm:inline truncate">{activeCase.scopeLabel}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="p-1.5 rounded-lg hover:bg-[#F4F4F5] text-[#71717A] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <h3 id="case-modal-title" className="font-display font-bold text-2xl sm:text-3xl text-[#111113]">
                {activeCase.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {activeCase.metrics.map((m) => (
                  <div key={m.label} className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-3">
                    <div className="font-display font-bold text-xl text-[#111113]">{m.value}</div>
                    <div className="text-[11px] text-[#71717A] mt-0.5 leading-tight">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-rose-50/60 border border-rose-200/80 rounded-xl p-4">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-800 flex items-center gap-1.5 mb-1.5">
                  <Target className="w-3.5 h-3.5" />
                  Core Bottleneck Identified
                </h4>
                <p className="text-sm text-[#111113] leading-relaxed">{activeCase.problem}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#71717A] flex items-center gap-1.5 mb-3">
                  <CheckSquare className="w-3.5 h-3.5" />
                  Step-by-Step Execution
                </h4>
                <ol className="space-y-2.5">
                  {activeCase.execution.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-3.5 text-sm text-[#111113]"
                    >
                      <span className="font-mono text-xs font-semibold text-emerald-700 shrink-0 mt-0.5">
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5 mb-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Net Outcome
                </h4>
                <p className="text-sm text-[#111113] leading-relaxed">{activeCase.outcome}</p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E4E4E7]">
                <div className="flex flex-wrap gap-1.5">
                  {activeCase.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-0.5 rounded-full bg-[#F4F4F5] text-xs font-medium text-[#52525B]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const selectedTitle = activeCase.category;
                    setActiveCase(null);
                    onSelectEngagement('freelance', `Similar to: ${selectedTitle}`);
                  }}
                  className="min-btn px-4 py-2.5 bg-[#111113] hover:bg-emerald-700 text-white text-sm font-semibold shrink-0 cursor-pointer"
                >
                  Need This For Your Site? →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
