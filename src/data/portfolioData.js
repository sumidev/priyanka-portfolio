export const PROFILE = {
  name: 'Priyanka Choudhary',
  initials: 'PC',
  role: 'SEO Analyst',
  tagline: 'Technical SEO · eCommerce (Shopify & GMC) · Answer Engine Optimization (AEO)',
  location: 'Mohali, Punjab, India',
  availability: 'Open to Full-Time Roles & Freelance',
  workPreference: 'Mohali / Chandigarh / Delhi NCR / Remote',
  experienceYears: '4+ Years',
  phone: '+91-7876786575',
  whatsappNumber: '917876786575',
  email: 'priyanka.ch719@gmail.com',
  linkedin: 'https://www.linkedin.com/in/priyankachoudhary',
  linkedinDisplay: 'linkedin.com/in/priyankachoudhary',
  summary:
    'SEO Analyst with 4+ years of hands-on experience across on-page, off-page, technical SEO, and eCommerce growth. Proven track record executing end-to-end strategies—from Screaming Frog site audits, JSON-LD Schema implementation, and Shopify + Google Merchant Center optimization to GA4/GSC reporting and AI-first Answer Engine Optimization (AEO).',
  educationHighlight: 'BCA (2023–2026) · Diploma in Computer Engineering',
};

export const IMPACT_STATS = [
  {
    value: '4+ Yrs',
    label: 'Active SEO Execution',
    sub: '4 Agencies · Jun 2022 – Present',
    icon: 'Clock',
  },
  {
    value: '25+',
    label: 'Client Sites Audited & Ranked',
    sub: 'eCommerce, B2B, SaaS & Local',
    icon: 'Globe',
  },
  {
    value: '+38%',
    label: 'Avg. Organic Click Lift',
    sub: 'Within 4–6 Months of Fixes',
    icon: 'TrendingUp',
    highlight: true,
  },
  {
    value: '94 / 100',
    label: 'Avg. Technical Health Score',
    sub: 'Crawl, CWV & Schema Cleanup',
    icon: 'Activity',
  },
];

export const SANDBOX_TABS = [
  {
    id: 'technical',
    code: '01',
    title: 'Technical & CWV',
    icon: 'Cpu',
    badge: 'Screaming Frog + GSC',
    headline: 'Eliminate crawl waste, fix indexation leaks, and pass Core Web Vitals.',
    description:
      'Backed by a Diploma in Computer Engineering & BCA, I inspect DOM structure, render-blocking scripts, canonical tags, and server responses directly—not just surface-level plugin scores.',
    checklist: [
      'Full crawl via Screaming Frog to resolve 4xx/5xx errors, redirect chains & orphan pages',
      'XML sitemap hygiene, robots.txt directives & canonical consolidation for faceted URLs',
      'LCP, INP, and CLS diagnostics across mobile & desktop templates',
      'Weekly Google Search Console coverage, indexing & query cannibalization tracking',
    ],
    outputLabel: 'diagnostic-audit.log',
    codeSnippet: `Audit_Target: Core Client Store (1,420 URLs)
--------------------------------------------------
[FIXED] 184 Broken Internal Links & 302 Chains
[FIXED] 46 Duplicate Meta / Canonical Conflicts
[CWV]   Mobile LCP: 2.9s -> 1.3s | CLS: 0.18 -> 0.03
[GSC]   Valid Indexed Product Pages: 78% -> 97%`,
  },
  {
    id: 'ecommerce',
    code: '02',
    title: 'Shopify & GMC',
    icon: 'ShoppingBag',
    badge: 'eCommerce Revenue',
    headline: 'Turn product & collection pages into high-intent organic conversion engines.',
    description:
      'Hands-on optimization for Shopify storefronts and Google Merchant Center feeds—bridging organic SERPs and free/paid product listings cleanly.',
    checklist: [
      'Collection & PDP keyword mapping around buyer-intent modifiers (brand, material, use-case)',
      'Shopify URL structure cleanup (/collections/ vs /products/ canonicals) & internal cross-linking',
      'Google Merchant Center feed troubleshooting: GTIN, pricing mismatch, availability & title enrichment',
      'Clean alt-text, variant handling, and seasonal email retention support via Zoho & Mailchimp',
    ],
    outputLabel: 'gmc-shopify-health.txt',
    codeSnippet: `Store_Scope: D2C Shopify Catalog (380 SKUs)
--------------------------------------------------
GMC Feed Approval Rate  : 81% -> 98.4%
Product Rich Results    : Valid (Price + Rating + Stock)
Collection Page CTR     : 1.8% -> 2.7% (+50% lift)
Non-Brand Product Clicks: +38% in 5 Months`,
  },
  {
    id: 'schema',
    code: '03',
    title: 'Schema JSON-LD',
    icon: 'Code2',
    badge: 'Structured Data',
    headline: 'Speak directly to search crawlers with error-free structured data.',
    description:
      'I write, validate, and deploy clean JSON-LD markup (Product, Review, FAQPage, Organization, LocalBusiness, BreadcrumbList) to capture higher SERP real estate and CTR.',
    checklist: [
      'Custom JSON-LD deployment verified in Google Rich Results Test & Schema Validator',
      'Nested Offer, AggregateRating & MerchantReturnPolicy properties for eCommerce trust',
      'FAQPage & HowTo entity alignment to support featured snippets and zero-click citations',
      'Consistent Organization & sameAs entity graph linking brand profiles',
    ],
    outputLabel: 'product-schema.json',
    codeSnippet: `{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Organic Cold-Pressed Serum",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "price": "899",
    "availability": "https://schema.org/InStock"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "142"
  }
}`,
  },
  {
    id: 'aeo',
    code: '04',
    title: 'AEO & AI Search',
    icon: 'Sparkles',
    badge: 'AI Overviews + Reddit/Quora',
    headline: 'Rank inside AI Overviews, ChatGPT Search, Perplexity & community threads.',
    description:
      'Search has moved beyond 10 blue links. I structure scannable, citation-worthy answers and build authentic off-page footprint across Reddit, Quora, and industry forums.',
    checklist: [
      'Question-led H2/H3 structuring with concise 40–60 word direct answers for LLM extraction',
      'Strategic, non-spammy brand presence & problem-solving threads on Reddit, Quora & forums',
      'AI-assisted semantic keyword clustering, content brief scaling, and automated reporting',
      'Entity consistency across website copy, social profiles, and third-party editorial mentions',
    ],
    outputLabel: 'aeo-citation-tracker.md',
    codeSnippet: `Channel_Mix: AI Search + Community Authority
--------------------------------------------------
Target Queries Cited in AI Overviews : 15+ Keywords
Reddit / Quora Referral Discussions  : 3.2x Growth
Pillar Page Avg. Engagement Rate     : +29%
Brief & Monthly Audit Turnaround     : 40% Faster`,
  },
];

export const CASE_STUDIES = [
  {
    id: 'shopify-gmc',
    category: 'eCommerce SEO',
    icon: 'ShoppingBag',
    scopeLabel: 'Ingenious Netsoft Scope · Shopify & GMC',
    title: 'Shopify Storefront & Google Merchant Center Optimization',
    summary:
      'Restructured product/collection SEO, resolved Merchant Center feed disapprovals, deployed Product JSON-LD, and improved mobile Core Web Vitals for D2C client catalogs.',
    metrics: [
      { value: '+38%', label: 'Organic Product Clicks (5 mo)' },
      { value: '98%', label: 'GMC Feed Approval Rate' },
      { value: '+24%', label: 'Rich Snippet CTR Lift' },
      { value: '1.1s', label: 'Mobile LCP (from 1.9s)' },
    ],
    tools: ['Shopify', 'Google Merchant Center', 'Schema Markup', 'GSC', 'GA4'],
    problem:
      'Client catalog suffered from duplicate product/collection URLs, 19% Merchant Center item disapprovals (price/availability mismatches), missing structured data, and slow mobile product page rendering.',
    execution: [
      'Audited all SKU feeds in Google Merchant Center; standardized product titles with high-intent buyer attributes and fixed GTIN/availability sync errors.',
      'Rewrote collection H1s, meta titles, and intro copy based on Ahrefs & GSC commercial-intent keyword gaps.',
      'Implemented valid Product, Offer, AggregateRating, and BreadcrumbList JSON-LD templates inside Shopify theme Liquid.',
      'Compressed oversized hero assets and deferred non-critical Shopify app scripts to bring mobile LCP under 1.2s.',
    ],
    outcome:
      'Merchant Center feed approval rose to 98%+, rich snippets rolled out across core SKUs, and non-branded organic product clicks grew 38% over 5 months with cleaner GA4 add-to-cart tracking.',
  },
  {
    id: 'technical-recovery',
    category: 'Technical SEO',
    icon: 'SearchCheck',
    scopeLabel: 'Webguruz Technologies Scope · Multi-Client',
    title: 'Full-Site Technical Audit, Crawl Cleanup & Editorial Link Building',
    summary:
      'Executed end-to-end technical audits, broken link/redirect remediation, and white-hat guest post outreach across multiple WordPress & service client accounts.',
    metrics: [
      { value: '180+', label: 'Crawl & 404 Errors Resolved' },
      { value: '+34%', label: 'Non-Branded Impressions' },
      { value: '12 / qtr', label: 'Editorial Guest Placements' },
      { value: '-28%', label: 'Avg. Page Load Time' },
    ],
    tools: ['Screaming Frog', 'Ahrefs', 'SEMrush', 'WordPress', 'GA4 & GSC'],
    problem:
      'Multiple SMB & agency client websites had accumulated redirect chains, unindexed service pages, slow WordPress plugins, and stagnant domain authority from outdated directory-only links.',
    execution: [
      'Ran deep Screaming Frog crawls to map 404s, 302 redirect chains, missing H1s, and thin tag archives bloating crawl budget.',
      'Rebuilt internal linking hubs connecting top blog posts to high-converting commercial service pages.',
      'Built custom GSC + GA4 client reporting dashboards tracking impressions, CTR, bounce/engagement, and organic goal completions.',
      'Replaced low-value links with targeted editorial guest posting and niche outreach vetted via Ahrefs DR & organic traffic checks.',
    ],
    outcome:
      'Resolved 180+ crawl issues per site batch, reduced page load times by ~28%, and drove a steady +34% lift in non-branded impressions within 4 months.',
  },
  {
    id: 'aeo-community',
    category: 'AEO & Off-Page',
    icon: 'Sparkles',
    scopeLabel: 'Modern Search Scope · AEO & AI Workflows',
    title: 'Answer Engine Optimization (AEO) & Reddit / Quora Authority Building',
    summary:
      'Adapted traditional SEO pages for AI-powered search citations and grew high-intent off-page visibility through authentic Reddit, Quora, and niche forum discussions.',
    metrics: [
      { value: '15+', label: 'AI Overview / Snippet Wins' },
      { value: '3.2x', label: 'Forum Referral Mentions' },
      { value: '+29%', label: 'Pillar Page Engagement' },
      { value: '40%', label: 'Faster Brief & Audit Ops' },
    ],
    tools: ['AI SEO Tools', 'Reddit', 'Quora', 'SEMrush', 'Schema / FAQ'],
    problem:
      'Informational keywords were losing clicks to zero-click SERPs and AI Overviews, while off-page efforts lacked credible brand mentions on user-generated platforms.',
    execution: [
      'Restructured informational blogs with clear question-based headings, comparison tables, and concise summary blocks tailored for AI extraction.',
      'Paired FAQPage and Organization schema with authentic expert-style answers on Reddit, Quora, and niche forums—linking only where genuinely helpful.',
      'Integrated AI tools into keyword clustering, semantic gap analysis, and client reporting workflows while keeping human editorial review strict.',
    ],
    outcome:
      'Captured 15+ featured snippet & AI Overview citations across priority topics, tripled community discussion visibility, and cut audit/brief prep time by 40%.',
  },
  {
    id: 'local-content',
    category: 'Local & Content',
    icon: 'MapPin',
    scopeLabel: 'Alpha Geeks & Oditi Scope · Local + Content',
    title: 'Google Business Profile Growth & Intent-Aligned Content Brief Engine',
    summary:
      'Drove local map pack visibility, structured weekly rank tracking, built keyword-mapped content briefs, and coordinated Canva social + Zoho/Mailchimp campaigns.',
    metrics: [
      { value: 'Top 3', label: 'Local Map Pack Rankings' },
      { value: '+45%', label: 'GBP Calls & Website Actions' },
      { value: '35+', label: 'Intent Content Briefs Built' },
      { value: '22%+', label: 'Email Campaign Open Rate' },
    ],
    tools: ['Google Business Profile', 'Moz', 'WordPress', 'Canva', 'Zoho & Mailchimp'],
    problem:
      'Local service clients had incomplete Google Business Profiles and writers were publishing generic blogs with zero search intent alignment or internal link planning.',
    execution: [
      'Audited and optimized GBP categories, service descriptions, geo-tagged visuals, Q&A, and review velocity workflows.',
      'Created repeatable, intent-aligned content briefs specifying primary/secondary keywords, search intent, H2 outlines, and internal link targets.',
      'Tracked keyword movements weekly to trigger timely on-page refreshes on pages sitting in positions #6–#15.',
      'Designed supporting social visuals in Canva and assisted Zoho/Mailchimp email campaigns to reinforce organic traffic touchpoints.',
    ],
    outcome:
      'Secured Top 3 Map Pack rankings across core local keywords, boosted GBP actions by 45% in 90 days, and turned blog output into consistent ranking improvements.',
  },
];

export const EXPERIENCE = [
  {
    role: 'SEO Analyst',
    company: 'Ingenious Netsoft Pvt. Ltd.',
    period: 'August 2025 – Present',
    badge: 'Current Role',
    current: true,
    bullets: [
      'Develop end-to-end SEO strategies via keyword research, competitor gap analysis, and deep site audits to improve SERP rankings.',
      'Optimize Shopify product/collection listings and manage Google Merchant Center feeds for eCommerce clients.',
      'Implement JSON-LD schema markup & structured data to unlock rich snippets and elevate CTR.',
      'Run technical audits fixing crawl issues, broken links, and Core Web Vitals for faster UX.',
      'Drive Answer Engine Optimization (AEO) for AI search and expand off-page authority across Reddit, Quora, and forums.',
      'Leverage AI tools for content workflows and reporting, plus Zoho & Mailchimp for email campaigns.',
    ],
  },
  {
    role: 'SEO Analyst',
    company: 'Webguruz Technologies Pvt. Ltd.',
    period: 'March 2024 – February 2025',
    badge: 'Agency Multi-Client',
    bullets: [
      'Owned complete on-page, off-page, and technical SEO execution across multiple client accounts with GA4 & GSC reporting.',
      'Conducted granular site audits to resolve crawl errors, broken links, redirect issues, and slow page speeds.',
      'Built authoritative backlinks via targeted guest posting, editorial outreach, and curated directory placements.',
    ],
  },
  {
    role: 'SEO Executive',
    company: 'Alpha Geeks Technologies',
    period: 'May 2023 – March 2024',
    badge: 'On-Page & Content',
    bullets: [
      'Boosted organic traffic and SERP visibility via meta optimization, semantic formatting, and internal linking architecture.',
      'Produced intent-aligned content briefs from keyword research and monitored weekly rankings for iterative updates.',
      'Managed social media posting to reinforce brand visibility and audience engagement.',
    ],
  },
  {
    role: 'SEO Trainee / Executive',
    company: 'Oditi Global Solutions Pvt. Ltd.',
    period: 'June 2022 – May 2023',
    badge: 'Foundation & Local SEO',
    bullets: [
      'Supported SERP improvements through consistent on-page updates and foundational off-page link building.',
      'Managed and optimized Google My Business (Google Business Profile) listings for local search visibility.',
      'Designed and published social media creatives in Canva; gained practical familiarity with Meta Ads campaign basics.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Core & Technical SEO',
    icon: 'Cpu',
    items: [
      'Technical SEO & Site Audits',
      'On-Page & Content Optimization',
      'Core Web Vitals (LCP, INP, CLS)',
      'Schema Markup / JSON-LD',
      'Keyword & Competitor Research',
      'Internal Linking Architecture',
    ],
  },
  {
    title: 'eCommerce & Modern Search',
    icon: 'ShoppingBag',
    items: [
      'Shopify Store & Product SEO',
      'Google Merchant Center Feeds',
      'Answer Engine Optimization (AEO)',
      'Google Business Profile (Local SEO)',
      'Off-Page & Guest Post Outreach',
      'Reddit, Quora & Forum Authority',
    ],
  },
  {
    title: 'Analytics & Auditing Stack',
    icon: 'BarChart3',
    items: [
      'Google Analytics 4 (GA4)',
      'Google Search Console (GSC)',
      'Ahrefs & SEMrush',
      'Screaming Frog SEO Spider',
      'Moz Pro',
      'AI Tools for SEO & Reporting',
    ],
  },
  {
    title: 'CMS, Email & Growth Ops',
    icon: 'Layers',
    items: [
      'Shopify & WordPress',
      'Zoho Campaigns & Mailchimp',
      'Canva Visual Assets',
      'Social Media Management',
      'Meta Ads (Familiar)',
      'Client Reporting & Handling',
    ],
  },
];

export const ENGAGEMENT_MODELS = [
  {
    id: 'audit-sprint',
    tag: 'Freelance · 7-Day Sprint',
    icon: 'SearchCheck',
    title: 'Deep Technical & eCommerce Audit',
    bestFor: 'Founders & Shopify/WordPress brands losing traffic or stuck on page 2',
    deliverables: [
      'Full Screaming Frog crawl & GSC indexation diagnostic',
      'Core Web Vitals, broken links & canonical action sheet',
      'Shopify / Google Merchant Center feed & schema review',
      'Top 15 quick-win keyword & internal link roadmap',
      '30-min walkthrough call with prioritized fix order',
    ],
    ctaLabel: 'Request Audit Sprint',
  },
  {
    id: 'monthly-retainer',
    tag: 'Freelance · Monthly Retainer',
    icon: 'TrendingUp',
    title: 'Full-Stack Organic & AEO Growth',
    bestFor: 'D2C brands, SaaS & agencies wanting steady monthly pipeline growth',
    deliverables: [
      'Monthly technical monitoring & on-page optimization',
      'Intent-aligned content briefs + Schema/FAQ deployment',
      'AEO optimization for AI Overviews + Reddit/Quora authority',
      'White-hat guest outreach & local GBP growth (if applicable)',
      'Bi-weekly rankings + monthly GA4/GSC KPI reporting',
    ],
    ctaLabel: 'Discuss Monthly Retainer',
    featured: true,
  },
  {
    id: 'full-time',
    tag: 'Full-Time Role · Immediate / Notice',
    icon: 'Briefcase',
    title: 'Dedicated In-House / Agency SEO Analyst',
    bestFor: 'Growth teams seeking a self-sufficient 4+ yr SEO specialist',
    deliverables: [
      'Independently handles 5–10+ client or brand properties',
      'Bridges technical execution (BCA + Engg) with business ROI',
      'Shopify + GMC + WordPress + GA4/GSC fluent from Day 1',
      'Client-facing communication, reporting & AI workflow speed',
      'Open to Mohali, Chandigarh, NCR, Bangalore & Remote',
    ],
    ctaLabel: 'Invite for Interview',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Chandigarh University',
    year: '2023 – 2026',
    highlight: 'Web technologies, databases, HTML/CSS/JS fundamentals & computing.',
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Govt. Millennium Polytechnic, Chamba',
    year: '2019 – 2021',
    highlight: 'Core systems, networking & engineering problem-solving mindset.',
  },
];

export const FULL_SCHOOLING = [
  { degree: '10+2 (Non-Medical)', institution: 'Govt. Senior Secondary School, Ghar', year: '2019' },
  { degree: '10th (General)', institution: 'N.K. Public Senior Secondary School, Ghar', year: '2017' },
];
