import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  MapPin,
  Copy,
  Check,
  Send,
  MessageSquare,
  FileText,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ presetMode, presetTopic, onOpenCv }) {
  const [mode, setMode] = useState(presetMode || 'fulltime');
  const [nameOrCompany, setNameOrCompany] = useState('');
  const [websiteOrLocation, setWebsiteOrLocation] = useState('');
  const [scope, setScope] = useState(presetTopic || 'Full-Time SEO Analyst Role');
  const [notes, setNotes] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (presetMode) {
      setMode(presetMode);
    }
    if (presetTopic) {
      setScope(presetTopic);
    } else if (presetMode === 'fulltime') {
      setScope('Full-Time SEO Analyst Role');
    } else if (presetMode === 'freelance') {
      setScope('Technical & eCommerce SEO Audit / Retainer');
    }
  }, [presetMode, presetTopic]);

  const buildBriefText = () => {
    if (mode === 'fulltime') {
      return `Hi Priyanka,\n\nWe saw your SEO portfolio and would like to connect regarding a Full-Time opportunity.\n\n- Company / Team: ${nameOrCompany || 'TBD'}\n- Role / Focus: ${scope || 'SEO Analyst'}\n- Location / Work Mode: ${websiteOrLocation || 'Remote / Hybrid'}\n- Details: ${notes || 'Would love to schedule an introductory call.'}\n\nBest regards,`;
    }
    return `Hi Priyanka,\n\nI'd like to discuss a Freelance SEO project with you.\n\n- Name / Brand: ${nameOrCompany || 'TBD'}\n- Website URL: ${websiteOrLocation || 'TBD'}\n- Scope Needed: ${scope || 'SEO Audit / Monthly Growth'}\n- Goals / Timeline: ${notes || 'Looking to improve rankings, technical health & organic leads.'}\n\nLooking forward to hearing from you!`;
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    mode === 'fulltime'
      ? `Interview / SEO Analyst Role — ${nameOrCompany || 'Hiring Inquiry'}`
      : `Freelance SEO Inquiry — ${scope}`
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    buildBriefText()
  )}`;

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      // Ignore clipboard fallback
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="bg-[#FCFCFA] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-emerald-700">
                05 // Let&apos;s Connect
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111113] mt-1.5">
                Ready to Drive Real{' '}
                <span className="font-serif-accent italic font-normal text-emerald-700 text-[1.08em]">
                  Search Growth?
                </span>
              </h2>
              <p className="text-sm text-[#52525B] mt-2.5 leading-relaxed">
                Reach out directly for <strong className="text-[#111113]">Full-Time SEO Analyst roles</strong> or <strong className="text-[#111113]">Freelance Audits &amp; Retainers</strong>. Fast response on Email &amp; WhatsApp.
              </p>
            </div>

            <div className="space-y-3">
              <div className="min-card p-3.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#F4F4F5] flex items-center justify-center shrink-0 text-[#111113]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] text-[#71717A]">EMAIL</div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-xs sm:text-sm font-medium text-[#111113] hover:text-emerald-700 truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1.5 rounded-lg bg-[#F4F4F5] hover:bg-[#E4E4E7] text-xs font-medium text-[#111113] cursor-pointer shrink-0 inline-flex items-center gap-1"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#71717A]" />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone}`}
                className="min-card min-card-hover p-3.5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-[#71717A]">PHONE / WHATSAPP</div>
                  <div className="text-xs sm:text-sm font-medium text-[#111113]">{PROFILE.phone}</div>
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="min-card min-card-hover p-3.5 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-[#F4F4F5] text-[#111113] flex items-center justify-center shrink-0">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-[#71717A]">LINKEDIN</div>
                  <div className="text-xs sm:text-sm font-medium text-[#111113] truncate">
                    {PROFILE.linkedinDisplay}
                  </div>
                </div>
              </a>

              <div className="min-card p-3.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#F4F4F5] text-[#111113] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-mono text-[10px] text-[#71717A]">BASE LOCATION</div>
                  <div className="text-xs sm:text-sm font-medium text-[#111113]">
                    {PROFILE.location} (Open to Relocation &amp; Remote)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Sleek Minimal Brief Builder */}
          <div className="lg:col-span-7 min-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-5 border-b border-[#E4E4E7]">
              <div>
                <h3 className="font-display font-bold text-xl text-[#111113]">Quick Brief Builder</h3>
                <p className="text-xs text-[#71717A] mt-0.5">
                  Select your inquiry mode and send directly via WhatsApp, Email, or Copy.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenCv}
                className="min-btn px-3 py-1.5 bg-[#F4F4F5] hover:bg-[#E4E4E7] text-xs font-medium text-[#111113] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#71717A]" />
                Print CV
              </button>
            </div>

            {/* Segmented Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F4F4F5] rounded-xl mb-5">
              <button
                type="button"
                onClick={() => {
                  setMode('fulltime');
                  setScope('Full-Time SEO Analyst Role');
                }}
                className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
                  mode === 'fulltime'
                    ? 'bg-white text-[#111113] shadow-xs'
                    : 'text-[#71717A] hover:text-[#111113]'
                }`}
              >
                Hire Full-Time
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('freelance');
                  setScope('Full-Stack Organic & AEO Growth');
                }}
                className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition-all ${
                  mode === 'freelance'
                    ? 'bg-white text-[#111113] shadow-xs'
                    : 'text-[#71717A] hover:text-[#111113]'
                }`}
              >
                Freelance Project
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                    {mode === 'fulltime' ? 'Company / Recruiter Name' : 'Your Name / Brand'}
                  </label>
                  <input
                    type="text"
                    value={nameOrCompany}
                    onChange={(e) => setNameOrCompany(e.target.value)}
                    placeholder={mode === 'fulltime' ? 'e.g., Acme Digital / HR Team' : 'e.g., Rohan · D2C Skincare'}
                    className="w-full bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] focus:outline-none focus:bg-white focus:border-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                    {mode === 'fulltime' ? 'Location / Work Mode' : 'Website URL'}
                  </label>
                  <input
                    type="text"
                    value={websiteOrLocation}
                    onChange={(e) => setWebsiteOrLocation(e.target.value)}
                    placeholder={mode === 'fulltime' ? 'e.g., Mohali / NCR / Remote' : 'e.g., https://yourstore.com'}
                    className="w-full bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] focus:outline-none focus:bg-white focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                  {mode === 'fulltime' ? 'Role / Focus Area' : 'Engagement Scope'}
                </label>
                <input
                  type="text"
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  className="w-full bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] focus:outline-none focus:bg-white focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                  {mode === 'fulltime' ? 'Role Notes / Interview Timing' : 'SEO Goals / Current Bottlenecks'}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    mode === 'fulltime'
                      ? 'Share team size, product/agency focus, or preferred interview slot...'
                      : 'Tell me about your platform (Shopify/WordPress), traffic goals, or feed issues...'
                  }
                  className="w-full bg-[#FAFAFA] border border-[#E4E4E7] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] focus:outline-none focus:bg-white focus:border-emerald-600"
                />
              </div>

              <div className="grid sm:grid-cols-3 gap-2.5 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-btn bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 px-3 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  WhatsApp Now
                </a>
                <a
                  href={mailtoHref}
                  className="min-btn bg-[#111113] hover:bg-zinc-800 text-white py-2.5 px-3 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  Open Email Draft
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="min-btn bg-white hover:bg-[#F4F4F5] border border-[#E4E4E7] text-[#111113] py-2.5 px-3 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copiedBrief ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-[#71717A]" />}
                  {copiedBrief ? 'Brief Copied!' : 'Copy Brief'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-14 pt-6 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#71717A]">
          <div>© {new Date().getFullYear()} {PROFILE.name} · SEO Analyst</div>
          <div>Minimalist SEO Portfolio · Semantic HTML &amp; JSON-LD Schema</div>
        </div>
      </div>
    </footer>
  );
}
