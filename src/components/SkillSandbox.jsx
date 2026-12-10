import React, { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Check,
  Cpu,
  ShoppingBag,
  Code2,
  Sparkles,
  BarChart3,
  Layers,
  Terminal,
} from 'lucide-react';
import { SANDBOX_TABS, SKILL_GROUPS } from '../data/portfolioData';

const ICON_MAP = {
  Cpu,
  ShoppingBag,
  Code2,
  Sparkles,
  BarChart3,
  Layers,
};

export default function SkillSandbox() {
  const [activeId, setActiveId] = useState(SANDBOX_TABS[0].id);
  const [copiedCode, setCopiedCode] = useState(false);

  const activeTab = SANDBOX_TABS.find((t) => t.id === activeId) || SANDBOX_TABS[0];

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section id="capabilities" className="dark-dot-grid text-white border-b border-zinc-800 py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-400">
              01 // Capabilities &amp; Workflow
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white mt-1.5">
              Not Checklist SEO —{' '}
              <span className="font-serif-accent italic font-normal text-emerald-400 text-[1.08em]">
                Full-Stack Execution.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md">
            Inspect how I diagnose crawl health, optimize Shopify &amp; Merchant Center feeds, ship JSON-LD Schema, and capture AI citations.
          </p>
        </div>

        {/* Sleek Dark Segmented Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {SANDBOX_TABS.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            const Icon = ICON_MAP[tab.icon] || Cpu;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveId(tab.id);
                  setCopiedCode(false);
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                  isSelected
                    ? 'bg-white/10 text-white border-emerald-500/60 shadow-lg shadow-emerald-950/30'
                    : 'bg-white/[0.03] text-zinc-300 border-white/10 hover:bg-white/[0.06] hover:border-white/20'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                    isSelected
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : 'bg-white/5 border-white/10 text-zinc-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-zinc-400">{tab.code}</div>
                  <div className="text-sm font-semibold truncate">{tab.title}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Frosted Glass Workbench Card */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden grid lg:grid-cols-12 mb-14 shadow-2xl">
          <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-medium">
              {activeTab.badge}
            </span>
            <h3 className="font-display font-bold text-2xl sm:text-[1.75rem] text-white leading-snug">
              {activeTab.headline}
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {activeTab.description}
            </p>
            <ul className="space-y-3 pt-2">
              {activeTab.checklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Code / Diagnostic Window */}
          <div className="lg:col-span-5 bg-[#07080A] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 mr-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="font-mono text-xs text-zinc-400 inline-flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    {activeTab.outputLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopySnippet}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 font-mono text-[11px] text-zinc-200 cursor-pointer transition-colors"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="font-mono text-xs leading-relaxed text-emerald-200/90 overflow-x-auto whitespace-pre-wrap">
                {activeTab.codeSnippet}
              </pre>
            </div>

            <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-zinc-400">
              <span>Validated via GSC + GA4</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                Production Ready
              </span>
            </div>
          </div>
        </div>

        {/* Frosted Tool Stack Matrix */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.icon] || Layers;
            return (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.05] hover:border-emerald-500/35 p-5 transition-all"
              >
                <div className="flex items-center gap-2.5 mb-3.5 pb-3 border-b border-white/10">
                  <span className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="font-display font-semibold text-sm text-white">
                    {group.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs sm:text-[13px] text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
