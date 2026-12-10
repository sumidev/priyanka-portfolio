import React, { useState } from 'react';
import {
  MapPin,
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  Sparkles,
  TrendingUp,
  Cpu,
  ShoppingBag,
  Code2,
  GraduationCap,
  ShieldCheck,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection({ onQuickHire, onOpenCv }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const corePillars = [
    { label: 'Technical SEO & CWV', icon: Cpu },
    { label: 'Shopify & GMC Feeds', icon: ShoppingBag },
    { label: 'Schema JSON-LD', icon: Code2 },
    { label: 'AEO & AI Citations', icon: Sparkles },
  ];

  return (
    <section id="top" className="hero-grid-bg border-b border-[#E4E4E7] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        {/* Status & Location Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-200/90 text-emerald-800 text-xs font-medium shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {PROFILE.availability}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#E4E4E7] text-[#52525B] text-xs font-medium shadow-2xs">
            <MapPin className="w-3.5 h-3.5 text-emerald-600" />
            {PROFILE.workPreference}
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.55rem] leading-[1.06] tracking-tight text-[#111113]">
              Organic search growth engineered for{' '}
              <span className="font-serif-accent italic font-normal text-emerald-700 text-[1.08em]">
                real revenue.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#52525B] leading-relaxed max-w-xl">
              I&apos;m <strong className="font-semibold text-[#111113]">{PROFILE.name}</strong> — an SEO Analyst with{' '}
              <strong className="font-semibold text-[#111113]">4+ years of agency &amp; eCommerce experience</strong>. With a Computer Engineering &amp; BCA foundation, I execute technical audits, Shopify &amp; Merchant Center optimization, JSON-LD Schema, and AI Search (AEO) end-to-end.
            </p>

            {/* Primary CTA Cluster */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onQuickHire('fulltime', 'Full-Time SEO Analyst Role')}
                className="min-btn px-5 py-3 bg-[#111113] hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-md shadow-zinc-950/10"
              >
                Hire Me Full-Time
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onQuickHire('freelance', 'Monthly Retainer / Audit')}
                className="min-btn px-5 py-3 bg-white hover:bg-[#F4F4F5] border border-[#D4D4D8] text-[#111113] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-2xs"
              >
                <Sparkles className="w-4 h-4 text-emerald-600" />
                Book Freelance / Audit
              </button>

              <button
                type="button"
                onClick={onOpenCv}
                className="min-btn px-3.5 py-3 text-sm font-medium text-[#52525B] hover:text-[#111113] hover:bg-white/80 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                View ATS CV
              </button>
            </div>

            {/* Email & Experience Verification */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#71717A]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E4E4E7] hover:border-emerald-300 font-mono text-[#111113] transition-colors cursor-pointer shadow-2xs"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied: {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#71717A]" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Currently @ <strong className="text-[#111113] font-medium">Ingenious Netsoft</strong> · Ex-Webguruz
              </span>
            </div>
          </div>

          {/* Right Column: Layered Visual Analytics Showcase */}
          <div className="lg:col-span-6 relative">
            {/* Ambient Gradient Glow */}
            <div
              className="absolute -inset-4 bg-gradient-to-tr from-emerald-400/20 via-teal-300/10 to-sky-400/20 rounded-3xl blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Floating Micro Pill: Top Right */}
            <div className="hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-md border border-[#E4E4E7] rounded-full px-3.5 py-1.5 shadow-lg shadow-zinc-950/5 absolute -top-4 right-4 z-20 animate-float-slow">
              <Zap className="w-3.5 h-3.5 text-emerald-600 fill-emerald-100" />
              <span className="font-mono text-[11px] font-semibold text-[#111113]">
                CWV Mobile LCP: 1.1s
              </span>
            </div>

            {/* Floating Micro Pill: Bottom Left */}
            <div className="hidden sm:flex items-center gap-2 bg-[#111113] text-white border border-zinc-800 rounded-full px-3.5 py-1.5 shadow-xl absolute -bottom-4 left-4 z-20 animate-float-delayed">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-mono text-[11px] font-medium">
                Product &amp; FAQ JSON-LD Valid
              </span>
            </div>

            {/* Main Dashboard Card */}
            <div className="relative z-10 min-card p-5 sm:p-6 bg-white/95 backdrop-blur-sm space-y-5">
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#111113] to-zinc-700 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {PROFILE.initials}
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-base text-[#111113] leading-tight">
                      {PROFILE.name}
                    </h2>
                    <p className="text-xs text-[#71717A] mt-0.5">
                      SEO Analyst · {PROFILE.experienceYears} Experience
                    </p>
                  </div>
                </div>

                {/* Circular Health Score Gauge */}
                <div className="flex items-center gap-2 bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl px-2.5 py-1.5">
                  <svg className="w-8 h-8 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#E4E4E7"
                      strokeWidth="3.5"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="3.5"
                      strokeDasharray="88"
                      strokeDashoffset="6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="leading-none">
                    <div className="font-mono text-xs font-bold text-[#111113]">94/100</div>
                    <div className="text-[10px] text-[#71717A] mt-0.5">Site Health</div>
                  </div>
                </div>
              </div>

              {/* Smooth SVG Area Chart Card */}
              <div className="rounded-2xl bg-gradient-to-b from-[#FAFAFA] to-white border border-[#E4E4E7] p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-[#111113] inline-flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    Organic Click Growth Trajectory
                  </span>
                  <span className="font-mono text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    +38% Avg Lift
                  </span>
                </div>

                <div className="relative h-32 w-full">
                  <svg
                    viewBox="0 0 360 110"
                    className="w-full h-full overflow-visible"
                    role="img"
                    aria-label="Organic click trajectory growing from Q1 baseline to +38% in Q4"
                  >
                    <defs>
                      <linearGradient id="seoAreaFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>

                    {/* Subtle Horizontal Grid Lines */}
                    <line x1="0" y1="25" x2="360" y2="25" stroke="#E4E4E7" strokeDasharray="4 4" strokeWidth="1" />
                    <line x1="0" y1="58" x2="360" y2="58" stroke="#E4E4E7" strokeDasharray="4 4" strokeWidth="1" />
                    <line x1="0" y1="90" x2="360" y2="90" stroke="#E4E4E7" strokeWidth="1" />

                    {/* Area Fill */}
                    <path
                      d="M 20 84 C 75 80, 100 66, 130 62 C 175 56, 200 44, 240 36 C 285 28, 315 18, 340 14 L 340 90 L 20 90 Z"
                      fill="url(#seoAreaFill)"
                    />

                    {/* Smooth Growth Curve */}
                    <path
                      d="M 20 84 C 75 80, 100 66, 130 62 C 175 56, 200 44, 240 36 C 285 28, 315 18, 340 14"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="2.75"
                      strokeLinecap="round"
                    />

                    {/* Data Nodes */}
                    <circle cx="20" cy="84" r="4" fill="#FFFFFF" stroke="#71717A" strokeWidth="2" />
                    <circle cx="130" cy="62" r="4" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
                    <circle cx="240" cy="36" r="4" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
                    <circle cx="340" cy="14" r="6" fill="#059669" stroke="#D1FAE5" strokeWidth="3" />

                    {/* Labels */}
                    <text x="20" y="106" textAnchor="middle" className="fill-[#71717A] font-mono text-[10px]">
                      Q1 Audit
                    </text>
                    <text x="130" y="106" textAnchor="middle" className="fill-[#71717A] font-mono text-[10px]">
                      Q2 Tech Fix
                    </text>
                    <text x="240" y="106" textAnchor="middle" className="fill-[#71717A] font-mono text-[10px]">
                      Q3 Schema
                    </text>
                    <text x="340" y="106" textAnchor="middle" className="fill-[#059669] font-mono text-[10px] font-semibold">
                      Q4 +38%
                    </text>
                  </svg>
                </div>
              </div>

              {/* Core Pillars Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {corePillars.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.label}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#FAFAFA] border border-[#E4E4E7] text-xs font-medium text-[#111113]"
                    >
                      <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="truncate">{pillar.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Education Footer */}
              <div className="pt-3 border-t border-[#E4E4E7] flex items-center justify-between gap-2 text-xs text-[#52525B]">
                <span className="inline-flex items-center gap-2 truncate">
                  <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="truncate">{PROFILE.educationHighlight}</span>
                </span>
                <span className="font-mono text-[10px] text-[#71717A] shrink-0">GSC · GA4</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
