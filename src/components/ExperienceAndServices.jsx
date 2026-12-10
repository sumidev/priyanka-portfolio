import React from 'react';
import {
  Briefcase,
  GraduationCap,
  ArrowUpRight,
  Check,
  SearchCheck,
  TrendingUp,
  Award,
} from 'lucide-react';
import { EXPERIENCE, EDUCATION, ENGAGEMENT_MODELS } from '../data/portfolioData';

const ENGAGEMENT_ICON_MAP = {
  SearchCheck,
  TrendingUp,
  Briefcase,
};

export default function ExperienceAndServices({ onSelectEngagement }) {
  return (
    <>
      {/* Career Timeline + Education */}
      <section id="experience" className="border-b border-[#E4E4E7] bg-[#FAFAFA] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-700">
                03 // Experience &amp; Education
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111113] mt-1.5">
                4+ Years of{' '}
                <span className="font-serif-accent italic font-normal text-emerald-700 text-[1.08em]">
                  Progressive Ownership.
                </span>
              </h2>
            </div>
            <span className="font-mono text-xs text-[#52525B] bg-white border border-[#E4E4E7] px-3.5 py-1.5 rounded-full self-start md:self-auto shadow-2xs">
              Trainee (2022) → Executive → SEO Analyst
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Vertical Timeline */}
            <div className="lg:col-span-8 relative pl-6 sm:pl-7 border-l border-[#E4E4E7] space-y-6">
              {EXPERIENCE.map((job) => (
                <div key={`${job.company}-${job.period}`} className="relative min-card min-card-hover p-6">
                  <span
                    className={`absolute -left-[31px] sm:-left-[35px] top-7 w-3.5 h-3.5 rounded-full border-2 border-white ${
                      job.current ? 'bg-emerald-600 ring-4 ring-emerald-100' : 'bg-zinc-400'
                    }`}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-mono text-[11px] font-medium border ${
                        job.current
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'bg-[#FAFAFA] border-[#E4E4E7] text-[#52525B]'
                      }`}
                    >
                      {job.badge}
                    </span>
                    <span className="font-mono text-xs text-[#71717A]">{job.period}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#111113] flex items-center gap-2 mb-3">
                    <Briefcase className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      {job.role} · <span className="text-[#52525B] font-semibold">{job.company}</span>
                    </span>
                  </h3>

                  <ul className="space-y-2">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#52525B]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Sidebar: Education & Readiness */}
            <div className="lg:col-span-4 space-y-5">
              <div className="min-card p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#71717A]">
                  <GraduationCap className="w-4 h-4 text-emerald-600" />
                  Technical Education
                </div>
                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl p-4">
                      <span className="font-mono text-[11px] font-medium text-[#52525B] bg-white border border-[#E4E4E7] px-2 py-0.5 rounded-full">
                        {edu.year}
                      </span>
                      <h4 className="font-display font-bold text-sm text-[#111113] mt-2 leading-snug">
                        {edu.degree}
                      </h4>
                      <p className="text-xs text-[#52525B] mt-0.5">{edu.institution}</p>
                      <p className="text-xs text-[#71717A] mt-2 leading-relaxed">
                        {edu.highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#111113] to-zinc-900 text-white p-6 space-y-3.5 border border-zinc-800 shadow-lg">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <Award className="w-4 h-4" />
                  WEEK-1 READY
                </div>
                <h3 className="font-display font-bold text-lg leading-snug">
                  Self-Sufficient From Day One
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Owns technical audits, Shopify + GMC &amp; GA4/GSC reporting end-to-end.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Builds AI Search (AEO) &amp; Reddit/Quora authority programs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Experienced in client calls, weekly reviews &amp; cross-team delivery.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Options */}
      <section id="services" className="border-b border-[#E4E4E7] bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-700">
              04 // Engagement Options
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111113] mt-1.5">
              Hire Me On Your Team — Or Book Me For{' '}
              <span className="font-serif-accent italic font-normal text-emerald-700 text-[1.08em]">
                Growth.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#52525B] mt-2.5">
              Structured for hiring teams seeking a full-time SEO Analyst and brands looking for focused freelance execution.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 items-stretch">
            {ENGAGEMENT_MODELS.map((model) => {
              const isFullTime = model.id === 'full-time';
              const Icon = ENGAGEMENT_ICON_MAP[model.icon] || Briefcase;
              return (
                <div
                  key={model.id}
                  className={`rounded-2xl p-6 flex flex-col justify-between transition-all ${
                    isFullTime
                      ? 'bg-gradient-to-b from-[#111113] to-[#18181B] text-white border border-zinc-800 shadow-xl'
                      : model.featured
                      ? 'bg-gradient-to-b from-emerald-50/70 via-white to-white border border-emerald-300 shadow-sm'
                      : 'min-card min-card-hover'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                          isFullTime
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : model.featured
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-[#F4F4F5] text-[#111113]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span
                        className={`font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                          isFullTime
                            ? 'border-white/15 bg-white/5 text-emerald-300'
                            : model.featured
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                            : 'border-[#E4E4E7] bg-[#FAFAFA] text-[#52525B]'
                        }`}
                      >
                        {model.tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl leading-snug">
                      {model.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm mt-2 pb-4 border-b ${
                        isFullTime
                          ? 'text-zinc-400 border-white/10'
                          : 'text-[#52525B] border-[#E4E4E7]'
                      }`}
                    >
                      {model.bestFor}
                    </p>

                    <ul className="space-y-2.5 my-5">
                      {model.deliverables.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2.5 text-xs sm:text-[13px] ${
                            isFullTime ? 'text-zinc-200' : 'text-[#52525B]'
                          }`}
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFullTime ? 'text-emerald-400' : 'text-emerald-600'
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectEngagement(
                        isFullTime ? 'fulltime' : 'freelance',
                        model.title
                      )
                    }
                    className={`min-btn w-full py-2.5 px-4 text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      isFullTime
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-[#111113]'
                        : model.featured
                        ? 'bg-[#111113] hover:bg-emerald-700 text-white'
                        : 'bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#111113]'
                    }`}
                  >
                    {model.ctaLabel}
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
