import React, { useEffect } from 'react';
import { X, Printer } from 'lucide-react';
import { PROFILE, EXPERIENCE, EDUCATION, FULL_SCHOOLING } from '../data/portfolioData';

export default function CvModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-[#E4E4E7] rounded-2xl shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="no-print sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E7] px-6 py-3.5 flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium text-[#71717A]">
            ATS Resume · {PROFILE.name}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="min-btn bg-[#111113] hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-[#F4F4F5] text-[#71717A] cursor-pointer"
              aria-label="Close CV preview"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable ATS Resume Body */}
        <div id="cv-printable-area" className="p-6 sm:p-10 text-[#111111] space-y-6">
          <div className="text-center border-b-2 border-[#111111] pb-4">
            <h2 id="cv-modal-title" className="font-bold text-2xl sm:text-3xl tracking-tight">
              {PROFILE.name.toUpperCase()}
            </h2>
            <p className="font-semibold text-base text-neutral-800 mt-0.5">{PROFILE.role}</p>
            <p className="text-xs sm:text-sm text-neutral-700 mt-1.5">
              {PROFILE.location} &nbsp;|&nbsp; {PROFILE.phone} &nbsp;|&nbsp; {PROFILE.email} &nbsp;|&nbsp; {PROFILE.linkedinDisplay}
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#111111] pb-1 mb-2">
              Professional Summary
            </h3>
            <p className="text-sm leading-relaxed text-neutral-800">
              SEO Analyst with 4+ years of experience in on-page, off-page, and technical SEO, including hands-on eCommerce SEO for client websites. Proven ability to plan and execute end-to-end SEO strategies, from auditing and optimizing websites to tracking performance and reporting results. Experienced in client handling and in adapting to evolving search trends, including AI-powered search, to improve organic rankings, traffic, and online visibility.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#111111] pb-1 mb-2">
              Skills &amp; Tools
            </h3>
            <div className="text-sm space-y-1.5 text-neutral-800">
              <p>
                <strong>SEO:</strong> On-Page SEO, Off-Page SEO, Link Building, Technical SEO, Keyword Research, Content Optimization, Competitor Analysis, Local SEO, Schema Markup / Structured Data, Site Audits, Core Web Vitals, Social Media Management, Answer Engine Optimization (AEO)
              </p>
              <p>
                <strong>Tools:</strong> Ahrefs, SEMrush, Moz, Screaming Frog, Google Analytics 4, Google Search Console, Google Merchant Center, Shopify, WordPress, Canva, Zoho, Mailchimp, Meta Ads (Familiar), AI Tools for SEO
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#111111] pb-1 mb-3">
              Work Experience
            </h3>
            <div className="space-y-4">
              {EXPERIENCE.map((job) => (
                <div key={`${job.company}-${job.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-bold text-sm sm:text-base">
                      {job.role} | {job.company}
                    </div>
                    <div className="font-mono text-xs text-neutral-700">{job.period}</div>
                  </div>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-sm text-neutral-800">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#111111] pb-1 mb-2.5">
              Education
            </h3>
            <div className="space-y-1.5 text-sm">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <strong>{edu.degree}</strong> | {edu.institution}
                  </span>
                  <span className="font-mono text-xs text-neutral-700">{edu.year}</span>
                </div>
              ))}
              {FULL_SCHOOLING.map((school) => (
                <div key={school.degree} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <strong>{school.degree}</strong> | {school.institution}
                  </span>
                  <span className="font-mono text-xs text-neutral-700">{school.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
