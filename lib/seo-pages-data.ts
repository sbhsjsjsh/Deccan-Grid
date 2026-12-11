import { ensureBrandMeta } from './site-config';
import type {
  InternalLinkItem,
  SeoCluster,
  SeoFaq,
  SeoPageRecord,
  SeoPageSummary,
  SeoSectionBlock,
} from './seo-types';

const LAUNCH_DATE = '2026-12-11';
const SINGLE_PLAN_PRICE = '₹9,999';
const STANDARD_TIMELINE = '5 – 7 business days';

interface PillarAxisItem {
  slug: string;
  label: string;
  shortDesc: string;
  painPoint: string;
}

interface PillarBlueprint {
  cluster: Exclude<SeoCluster, 'Core Website'>;
  priorityBase: number;
  intents: PillarAxisItem[]; // 20 items
  segments: PillarAxisItem[]; // 25 items -> 20 x 25 = 500 unique slugs per pillar
  relatedTemplates: [string, string, string, string];
  blogIntroLead: string;
  h2PrimaryTemplate: (kw: string, seg: string) => string;
  h2StepsTemplate: (kw: string, intent: string) => string;
  h2ActionTemplate: (seg: string) => string;
  deliverableSet: (intent: string, seg: string) => string[];
}

const REAL_ESTATE_SEGMENTS_CORE: PillarAxisItem[] = [
  { slug: 'realtors', label: 'Realtors', shortDesc: 'independent realtors closing residential deals', painPoint: 'relying heavily on crowded listing portals that share every buyer enquiry with rival agents' },
  { slug: 'real-estate-agents', label: 'Real Estate Agents', shortDesc: 'full-time real estate agents building repeat referrals', painPoint: 'losing home-seller mandates when prospects search their name online and find only basic profiles' },
  { slug: 'real-estate-brokers', label: 'Real Estate Brokers', shortDesc: 'managing brokers running multi-agent offices', painPoint: 'struggling to turn brokerage traffic into exclusive buyer and listing consultations' },
  { slug: 'luxury-real-estate-agents', label: 'Luxury Real Estate Agents', shortDesc: 'luxury property specialists representing premium villas and estates', painPoint: 'generic templates that fail to convey architectural taste to high-net-worth property sellers' },
  { slug: 'commercial-real-estate-brokers', label: 'Commercial Real Estate Brokers', shortDesc: 'commercial brokers advising on offices, retail, and warehouses', painPoint: 'slow, cluttered property pages that frustrate institutional tenants and investors' },
  { slug: 'property-consultants', label: 'Property Consultants', shortDesc: 'advisory-led property consultants guiding end-to-end investments', painPoint: 'lack of clear authority content explaining due diligence, yields, and advisory value' },
  { slug: 'real-estate-developers', label: 'Real Estate Developers', shortDesc: 'residential and mixed-use property developers launching new projects', painPoint: 'overpaying for aggregator ads instead of capturing direct site-visit registrations' },
  { slug: 'real-estate-teams', label: 'Real Estate Teams', shortDesc: 'collaborative realtor teams handling high transaction volume', painPoint: 'fragmented agent bio pages and inconsistent lead capture across specialties' },
  { slug: 'listing-agents', label: 'Listing Agents', shortDesc: 'seller-focused listing agents pitching exclusive mandates', painPoint: 'failing to prove digital marketing competence during homeowner listing presentations' },
  { slug: 'buyer-agents', label: 'Buyer Agents', shortDesc: 'dedicated buyer representatives guiding first-time and upgrade buyers', painPoint: 'missing early-stage buyers who research home-buying checklists on Google before calling' },
  { slug: 'new-realtors', label: 'New Realtors', shortDesc: 'newly licensed realtors establishing digital credibility fast', painPoint: 'appearing inexperienced online without a clean personal website and helpful guides' },
  { slug: 'top-producing-realtors', label: 'Top Producing Realtors', shortDesc: 'high-volume agents scaling inbound brand authority', painPoint: 'dated websites that do not reflect their current deal volume or client standards' },
  { slug: 'residential-property-advisors', label: 'Residential Property Advisors', shortDesc: 'family-home and apartment specialists', painPoint: 'slow mobile property showcases that cause busy homebuyers to bounce back to search results' },
  { slug: 'villa-and-estate-realtors', label: 'Villa and Estate Realtors', shortDesc: 'gated-villa and bespoke estate brokers', painPoint: 'poor photography presentation and unclear inquiry workflows for private viewings' },
  { slug: 'real-estate-agencies', label: 'Real Estate Agencies', shortDesc: 'boutique and full-service real estate agencies', painPoint: 'high monthly marketing spend with low organic search visibility across core buyer queries' },
  { slug: 'property-management-firms', label: 'Property Management Firms', shortDesc: 'rental and asset management agencies serving landlords', painPoint: 'missing landlord leads looking for reliable tenant screening and upkeep partners' },
  { slug: 'real-estate-investment-advisors', label: 'Real Estate Investment Advisors', shortDesc: 'advisors helping investors evaluate rental and capital growth', painPoint: 'unstructured service pages that hide investment criteria and consultation steps' },
  { slug: 'land-and-plot-brokers', label: 'Land and Plot Brokers', shortDesc: 'agricultural, residential plot, and land acquisition specialists', painPoint: 'buyers struggling to verify plot categories, documentation process, and direct advisor trust' },
  { slug: 'rental-and-leasing-agents', label: 'Rental and Leasing Agents', shortDesc: 'residential and corporate leasing specialists', painPoint: 'repetitive phone queries that could be pre-qualified by a clear, structured website' },
  { slug: 'pre-construction-realtors', label: 'Pre-Construction Realtors', shortDesc: 'specialists marketing off-plan and pre-launch residential units', painPoint: 'losing early investor registrations because project timelines and enquiry forms are buried' },
  { slug: 'office-leasing-brokers', label: 'Office Leasing Brokers', shortDesc: 'corporate workspace and commercial leasing advisors', painPoint: 'corporate decision-makers leaving sites that lack clean space breakdowns and fast enquiry paths' },
  { slug: 'industrial-real-estate-brokers', label: 'Industrial Real Estate Brokers', shortDesc: 'warehouse, logistics, and industrial property specialists', painPoint: 'difficulty showcasing floor specs, compliance readiness, and advisory experience clearly' },
  { slug: 'vacation-home-realtors', label: 'Vacation Home Realtors', shortDesc: 'second-home and holiday property consultants', painPoint: 'out-of-market buyers needing extra visual trust and seamless online consultation booking' },
  { slug: 'relocation-real-estate-agents', label: 'Relocation Real Estate Agents', shortDesc: 'realtors helping relocating families and executives find homes', painPoint: 'lack of structured relocation guides and simple remote enquiry scheduling' },
  { slug: 'home-builders-and-promoters', label: 'Home Builders and Promoters', shortDesc: 'custom home builders and boutique housing promoters', painPoint: 'relying solely on word of mouth while online homebuyers shortlist builders with crisp websites' },
];

const PILLAR_BLUEPRINTS: PillarBlueprint[] = [
  // ================= PILLAR 1: REALTOR WEB DESIGN (500 SLUGS) =================
  {
    cluster: 'Realtor Web Design',
    priorityBase: 0.9,
    segments: REAL_ESTATE_SEGMENTS_CORE,
    intents: [
      { slug: 'website-design-for', label: 'Website Design for', shortDesc: 'bespoke responsive website design built to convert property traffic', painPoint: 'outdated designs that erode buyer confidence' },
      { slug: 'custom-website-development-for', label: 'Custom Website Development for', shortDesc: 'clean-coded custom web development engineered for speed and SEO', painPoint: 'bloated page builders that fail mobile performance checks' },
      { slug: 'mobile-first-website-design-for', label: 'Mobile-First Website Design for', shortDesc: 'smartphone-optimized real estate websites built for on-the-go buyers', painPoint: 'pinch-and-zoom layouts that lose mobile enquiries' },
      { slug: 'modern-website-templates-for', label: 'Modern Website Templates for', shortDesc: 'clean architectural layouts tailored to real estate branding', painPoint: 'recycled themes that look identical to dozens of competing agents' },
      { slug: 'minimalist-website-design-for', label: 'Minimalist Website Design for', shortDesc: 'editorial, distraction-free web design putting properties first', painPoint: 'cluttered popups and noisy sidebars that distract serious buyers' },
      { slug: 'high-converting-website-for', label: 'High-Converting Website for', shortDesc: 'conversion-structured pages that turn visitors into direct consultations', painPoint: 'brochure websites that get visits but produce zero leads' },
      { slug: 'personal-brand-website-for', label: 'Personal Brand Website for', shortDesc: 'agent-centric websites showcasing expertise, listings, and trust', painPoint: 'hiding behind generic brokerage subpages with no personal identity' },
      { slug: 'property-showcase-website-for', label: 'Property Showcase Website for', shortDesc: 'visual property portfolio layouts highlighting photography and specs', painPoint: 'slow galleries that crop architectural photos poorly' },
      { slug: 'landing-page-design-for', label: 'Landing Page Design for', shortDesc: 'focused campaign landing pages for new projects and seller valuations', painPoint: 'sending ad or search traffic to unfocused homepages' },
      { slug: 'fast-loading-website-for', label: 'Fast-Loading Website for', shortDesc: 'lightweight performance-first websites scoring high on Core Web Vitals', painPoint: 'heavy scripts that take over five seconds to open on mobile data' },
      { slug: 'seo-friendly-website-design-for', label: 'SEO-Friendly Website Design for', shortDesc: 'search-engineered real estate websites built with clean semantic HTML', painPoint: 'pretty designs that search engines cannot crawl or rank properly' },
      { slug: 'website-redesign-guide-for', label: 'Website Redesign Guide for', shortDesc: 'step-by-step website modernization without losing existing search equity', painPoint: 'broken links and traffic drops after careless redesigns' },
      { slug: 'responsive-web-design-for', label: 'Responsive Web Design for', shortDesc: 'fluid desktop, tablet, and smartphone layouts for property research', painPoint: 'broken property grids on tablets and compact phones' },
      { slug: 'portfolio-website-design-for', label: 'Portfolio Website Design for', shortDesc: 'structured transaction and project showcase sites that win mandates', painPoint: 'having no organized visual archive of active and completed work' },
      { slug: 'lead-capture-website-for', label: 'Lead Capture Website for', shortDesc: 'friction-free inquiry websites capturing buyer and seller briefs 24/7', painPoint: 'buried contact forms with too many mandatory fields' },
      { slug: 'agency-website-builder-for', label: 'Agency Website Builder for', shortDesc: 'scalable multi-page agency websites without recurring platform bloat', painPoint: 'expensive subscriptions that lock agents out of their own domain data' },
      { slug: 'clean-ui-ux-design-for', label: 'Clean UI UX Design for', shortDesc: 'intuitive navigation and scannable property detail pages', painPoint: 'confusing menus that prevent prospects from finding services fast' },
      { slug: 'professional-web-presence-for', label: 'Professional Web Presence for', shortDesc: 'credible digital headquarters built for long-term real estate growth', painPoint: 'relying solely on social feeds where algorithms restrict reach' },
      { slug: 'brokerage-portal-design-for', label: 'Brokerage Portal Design for', shortDesc: 'organized multi-category property and advisory websites', painPoint: 'scattered listings with poor internal navigation' },
      { slug: 'conversion-focused-homepage-for', label: 'Conversion-Focused Homepage for', shortDesc: 'clear above-the-fold messaging paired with instant enquiry pathways', painPoint: 'vague headlines that fail to explain how the realtor helps within five seconds' },
    ],
    relatedTemplates: [
      'real estate web design for {seg}',
      'mobile friendly website for {seg}',
      'realtor website architecture {intent}',
      'property website conversion tips',
    ],
    blogIntroLead: 'A well-structured website acts as the digital headquarters for {segDesc}.',
    h2PrimaryTemplate: (kw, seg) => `Why ${kw} Directly Impacts Trust and Client Conversions`,
    h2StepsTemplate: (_kw, intent) => `Core Principles Behind Effective ${intent}`,
    h2ActionTemplate: (seg) => `Launching a Fast, Ownership-First Website for ${seg}`,
    deliverableSet: (intent, seg) => [
      `Custom mobile-friendly architecture tailored for ${seg.toLowerCase()}`,
      `Clean H1/H2/H3 structure and technical SEO built into your ${intent.toLowerCase().replace(/ for$/, '')}`,
      'Fast-loading property & service showcase pages with direct lead capture',
      'SSL security, dynamic XML sitemap, Search Console setup, and 100% ownership',
    ],
  },

  // ================= PILLAR 2: REALTOR SEO & TRAFFIC (500 SLUGS) =================
  {
    cluster: 'Realtor SEO & Traffic',
    priorityBase: 0.88,
    segments: REAL_ESTATE_SEGMENTS_CORE,
    intents: [
      { slug: 'seo-strategy-for', label: 'SEO Strategy for', shortDesc: 'sustainable organic search strategies targeting high-intent property buyers', painPoint: 'paying continuously for clicks without building lasting search equity' },
      { slug: 'google-ranking-guide-for', label: 'Google Ranking Guide for', shortDesc: 'practical on-page and technical ranking frameworks for real estate websites', painPoint: 'staying buried on page three while competing agencies capture organic calls' },
      { slug: 'keyword-research-for', label: 'Keyword Research for', shortDesc: 'mapping buyer, seller, and investor search intent into dedicated pages', painPoint: 'targeting broad vanity terms instead of transactional real estate keywords' },
      { slug: 'technical-seo-checklist-for', label: 'Technical SEO Checklist for', shortDesc: 'crawlability, canonicals, sitemaps, and Core Web Vitals optimization', painPoint: 'indexing errors and duplicate URLs silently suppressing rankings' },
      { slug: 'on-page-seo-guide-for', label: 'On-Page SEO Guide for', shortDesc: 'optimizing meta titles, headings, image alt text, and internal links', painPoint: 'publishing helpful pages without clear keyword and heading signals' },
      { slug: 'content-marketing-seo-for', label: 'Content Marketing SEO for', shortDesc: 'educational buyer and seller blog systems that attract organic inquiries', painPoint: 'thin 200-word pages that fail to answer real homeowner questions' },
      { slug: 'schema-markup-guide-for', label: 'Schema Markup Guide for', shortDesc: 'structured JSON-LD data for services, articles, breadcrumbs, and FAQs', painPoint: 'missing rich search context that helps Google understand your agency' },
      { slug: 'blog-seo-blueprint-for', label: 'Blog SEO Blueprint for', shortDesc: 'topic-cluster blogging frameworks engineered for realtor authority', painPoint: 'random news posts that never bring qualified property leads' },
      { slug: 'internal-linking-strategy-for', label: 'Internal Linking Strategy for', shortDesc: 'connecting pillar service pages and supporting guides naturally', painPoint: 'orphaned blog pages that search crawlers rarely revisit' },
      { slug: 'organic-traffic-growth-for', label: 'Organic Traffic Growth for', shortDesc: 'compounding search visibility that lowers cost per real estate lead', painPoint: 'unpredictable lead flow whenever paid ad budgets pause' },
      { slug: 'search-intent-optimization-for', label: 'Search Intent Optimization for', shortDesc: 'matching informational, navigational, and commercial real estate searches', painPoint: 'writing sales pitches on pages where users expect honest buying guides' },
      { slug: 'meta-title-and-description-tips-for', label: 'Meta Title and Description Tips for', shortDesc: 'higher click-through rates paired with navigational brand reinforcement', painPoint: 'truncated or duplicate meta tags lowering search CTR' },
      { slug: 'mobile-seo-optimization-for', label: 'Mobile SEO Optimization for', shortDesc: 'mobile-first indexing readiness for smartphone property searchers', painPoint: 'layout shifts and slow images hurting mobile search positions' },
      { slug: 'website-speed-seo-for', label: 'Website Speed SEO for', shortDesc: 'sub-2-second page performance for real estate galleries and blogs', painPoint: 'uncompressed photos dragging down search rankings and user engagement' },
      { slug: 'xml-sitemap-and-robots-guide-for', label: 'XML Sitemap and Robots Guide for', shortDesc: 'clean index management so Google prioritizes live revenue pages', painPoint: 'wasting crawl budget on draft, admin, or parameter URLs' },
      { slug: 'long-tail-keyword-seo-for', label: 'Long-Tail Keyword SEO for', shortDesc: 'capturing specific, ready-to-act buyer and seller search phrases', painPoint: 'fighting giant aggregators head-on instead of winning specific intent queries' },
      { slug: 'evergreen-seo-content-for', label: 'Evergreen SEO Content for', shortDesc: 'timeless property guides that generate enquiries month after month', painPoint: 'short-lived social posts that disappear from feeds within 48 hours' },
      { slug: 'eeat-authority-building-for', label: 'EEAT Authority Building for', shortDesc: 'demonstrating real estate experience, expertise, and transparency', painPoint: 'generic AI-sounding copy that fails to win trust from readers or Google' },
      { slug: 'competitor-seo-analysis-for', label: 'Competitor SEO Analysis for', shortDesc: 'identifying keyword gaps and content opportunities in real estate', painPoint: 'guessing which website pages to build next without search-intent clarity' },
      { slug: 'site-architecture-seo-for', label: 'Site Architecture SEO for', shortDesc: 'clean flat URL hierarchies that distribute authority cleanly', painPoint: 'deeply nested URLs that confuse both visitors and search engines' },
    ],
    relatedTemplates: [
      'organic google seo for {seg}',
      'real estate keyword strategy {intent}',
      'realtor blog content seo',
      'property website technical seo',
    ],
    blogIntroLead: 'Consistent organic search traffic gives {segDesc} a dependable pipeline independent of portal fees.',
    h2PrimaryTemplate: (kw, _seg) => `How ${kw} Builds Long-Term Organic Visibility`,
    h2StepsTemplate: (_kw, intent) => `Practical ${intent} Framework You Can Apply Immediately`,
    h2ActionTemplate: (seg) => `Turning Search Impressions Into Direct Leads for ${seg}`,
    deliverableSet: (_intent, seg) => [
      `Search-intent keyword structure tailored for ${seg.toLowerCase()}`,
      'Unique meta titles, meta descriptions, and semantic H1/H2/H3 architecture',
      'Clean JSON-LD schema, canonical URLs, robots.txt, and dynamic sitemap',
      'Fast mobile-first performance engineered for sustainable Google indexing',
    ],
  },

  // ================= PILLAR 3: REAL ESTATE LEADS (500 SLUGS) =================
  {
    cluster: 'Real Estate Leads',
    priorityBase: 0.87,
    segments: REAL_ESTATE_SEGMENTS_CORE,
    intents: [
      { slug: 'buyer-lead-generation-for', label: 'Buyer Lead Generation for', shortDesc: 'capturing active home and investment buyers directly on your site', painPoint: 'competing with five other agents for the same shared portal lead' },
      { slug: 'seller-lead-generation-for', label: 'Seller Lead Generation for', shortDesc: 'attracting property owners ready to list and sell cleanly', painPoint: 'struggling to fill listing inventory without cold calling' },
      { slug: 'direct-enquiry-funnel-for', label: 'Direct Enquiry Funnel for', shortDesc: 'streamlined inquiry journeys from article reader to booked call', painPoint: 'losing warm visitors who cannot find a simple next step' },
      { slug: 'home-valuation-lead-pages-for', label: 'Home Valuation Lead Pages for', shortDesc: 'seller-focused pricing consultation pages that earn listing briefs', painPoint: 'missing homeowners who research property value before choosing an agent' },
      { slug: 'exclusive-property-leads-for', label: 'Exclusive Property Leads for', shortDesc: '100% exclusive inbound leads owned directly by your brand', painPoint: 'paying recurring portal subscriptions for low-intent inquiries' },
      { slug: 'consultation-booking-flow-for', label: 'Consultation Booking Flow for', shortDesc: 'low-friction discovery request forms for serious buyers and sellers', painPoint: 'lengthy multi-step forms that cause mobile users to abandon' },
      { slug: 'lead-magnet-ideas-for', label: 'Lead Magnet Ideas for', shortDesc: 'helpful buyer checklists and seller prep guides that earn trust', painPoint: 'asking for contact details before offering any genuine value' },
      { slug: 'website-conversion-rate-tips-for', label: 'Website Conversion Rate Tips for', shortDesc: 'clarity, visual proof, and CTA placement that lift inquiry volume', painPoint: 'healthy website traffic that rarely converts into real conversations' },
      { slug: 'investor-lead-capture-for', label: 'Investor Lead Capture for', shortDesc: 'structured inquiry paths for yield-focused property investors', painPoint: 'generic consumer copy that fails to address investor decision factors' },
      { slug: 'inbound-marketing-funnel-for', label: 'Inbound Marketing Funnel for', shortDesc: 'connecting SEO blog guides directly to consultation forms', painPoint: 'dead-end blog posts with no clear enquiry call to action' },
      { slug: 'property-inquiry-form-tips-for', label: 'Property Inquiry Form Tips for', shortDesc: 'four-field mobile forms that maximize completion without spam', painPoint: 'intrusive forms requesting unnecessary personal data upfront' },
      { slug: 'qualified-lead-filtering-for', label: 'Qualified Lead Filtering for', shortDesc: 'pre-qualifying buyer intent through clear service and budget framing', painPoint: 'spending hours on mismatched calls instead of ready clients' },
      { slug: 'organic-lead-generation-for', label: 'Organic Lead Generation for', shortDesc: 'generating steady real estate leads from Google search without ad burn', painPoint: 'rising cost-per-click squeezing commission margins' },
      { slug: 'off-hours-lead-capture-for', label: 'Off-Hours Lead Capture for', shortDesc: '24/7 digital reception capturing evening and weekend property interest', painPoint: 'missing motivated buyers researching homes late at night' },
      { slug: 'seller-consultation-pages-for', label: 'Seller Consultation Pages for', shortDesc: 'clear step-by-step selling process pages that win homeowner trust', painPoint: 'homeowners uncertain what differentiates one listing agent from another' },
      { slug: 'buyer-guide-lead-funnels-for', label: 'Buyer Guide Lead Funnels for', shortDesc: 'educational purchase roadmaps that build rapport before first contact', painPoint: 'buyers ghosting after a single transactional listing inquiry' },
      { slug: 'referral-conversion-website-for', label: 'Referral Conversion Website for', shortDesc: 'reassuring web hubs that close warm word-of-mouth referrals', painPoint: 'referred prospects cooling off after finding an unpolished web presence' },
      { slug: 'listing-presentation-web-hub-for', label: 'Listing Presentation Web Hub for', shortDesc: 'live digital proof showing sellers how professionally you market homes', painPoint: 'relying only on static PDFs during competitive seller pitches' },
      { slug: 'high-intent-search-leads-for', label: 'High-Intent Search Leads for', shortDesc: 'capturing prospects actively searching for real estate representation', painPoint: 'chasing cold social interruptions instead of active search demand' },
      { slug: 'pipeline-consistency-guide-for', label: 'Pipeline Consistency Guide for', shortDesc: 'predictable monthly real estate enquiries from owned digital assets', painPoint: 'feast-or-famine deal cycles caused by inconsistent marketing' },
    ],
    relatedTemplates: [
      'exclusive leads for {seg}',
      'real estate conversion funnel {intent}',
      'buyer and seller lead capture',
      'realtor website enquiry optimization',
    ],
    blogIntroLead: 'Generating exclusive, high-intent enquiries is the #1 growth lever for {segDesc}.',
    h2PrimaryTemplate: (kw, _seg) => `Why ${kw} Outperforms Shared Listing Portals`,
    h2StepsTemplate: (_kw, intent) => `How to Structure ${intent} on Your Real Estate Website`,
    h2ActionTemplate: (seg) => `Capturing Qualified Leads 24/7 for ${seg}`,
    deliverableSet: (_intent, seg) => [
      `Conversion-tested enquiry flows built specifically for ${seg.toLowerCase()}`,
      'Clear 4-field mobile forms that work effortlessly on every smartphone',
      'Contextual CTA placement across home, service, and blog guide pages',
      'Complete lead tracking synced directly into your private admin panel',
    ],
  },

  // ================= PILLAR 4: PROPERTY SITE FEATURES (500 SLUGS) =================
  {
    cluster: 'Property Site Features',
    priorityBase: 0.85,
    segments: REAL_ESTATE_SEGMENTS_CORE,
    intents: [
      { slug: 'property-listing-grid-for', label: 'Property Listing Grid for', shortDesc: 'scannable card layouts displaying price, specs, and crisp photos', painPoint: 'messy listing pages where key property details are hard to compare' },
      { slug: 'idx-and-mls-integration-guide-for', label: 'IDX and MLS Integration Guide for', shortDesc: 'planning clean property search integrations without killing SEO speed', painPoint: 'heavy third-party iframe embeds that Google cannot index cleanly' },
      { slug: 'floor-plan-showcase-tips-for', label: 'Floor Plan Showcase Tips for', shortDesc: 'clear architectural floor plan presentation on desktop and mobile', painPoint: 'unreadable tiny PDF attachments that frustrate property buyers' },
      { slug: 'virtual-tour-section-guide-for', label: 'Virtual Tour Section Guide for', shortDesc: 'embedding walkthrough media without slowing down initial page load', painPoint: 'auto-playing videos that drain mobile bandwidth and hurt rankings' },
      { slug: 'mortgage-calculator-ux-for', label: 'Mortgage Calculator UX for', shortDesc: 'helpful affordability estimation concepts that keep buyers engaged', painPoint: 'buyers leaving your website to use third-party payment calculators' },
      { slug: 'property-filter-design-for', label: 'Property Filter Design for', shortDesc: 'intuitive budget, bedroom, and property-type filtering experiences', painPoint: 'overcomplicated search bars that overwhelm first-time visitors' },
      { slug: 'crm-lead-routing-setup-for', label: 'CRM Lead Routing Setup for', shortDesc: 'connecting website enquiries cleanly to follow-up workflows', painPoint: 'slow response times causing warm property leads to go cold' },
      { slug: 'neighborhood-guide-pages-for', label: 'Neighborhood Guide Pages for', shortDesc: 'creating evergreen lifestyle and community pages without spam', painPoint: 'copy-pasted area blurbs that offer no real insight to buyers' },
      { slug: 'property-gallery-optimization-for', label: 'Property Gallery Optimization for', shortDesc: 'next-gen image compression, aspect ratios, and descriptive alt text', painPoint: 'multi-megabyte photos stalling mobile loading times' },
      { slug: 'faq-accordion-design-for', label: 'FAQ Accordion Design for', shortDesc: 'answering buying, selling, and commission questions clearly with schema', painPoint: 'unanswered objections stopping visitors from submitting an inquiry' },
      { slug: 'mobile-navigation-ux-for', label: 'Mobile Navigation UX for', shortDesc: 'clean thumb-friendly menus and sticky enquiry actions on phones', painPoint: 'cramped headers that wrap awkwardly on small screens' },
      { slug: 'ssl-and-website-security-for', label: 'SSL and Website Security for', shortDesc: 'HTTPS encryption, safe forms, and spam protection for realtor sites', painPoint: 'browser "Not Secure" warnings driving away high-value property clients' },
      { slug: 'property-comparison-ux-for', label: 'Property Comparison UX for', shortDesc: 'helping buyers weigh features, layouts, and value side by side', painPoint: 'buyers losing track of options across cluttered tabs' },
      { slug: 'sticky-enquiry-sidebar-for', label: 'Sticky Enquiry Sidebar for', shortDesc: 'keeping consultation forms accessible without blocking content', painPoint: 'visitors having to scroll back up just to request a viewing' },
      { slug: 'structured-service-pages-for', label: 'Structured Service Pages for', shortDesc: 'dedicated buyer, seller, and advisory pages built for clarity', painPoint: 'lumping every real estate offering into one vague paragraph' },
      { slug: 'breadcrumb-navigation-seo-for', label: 'Breadcrumb Navigation SEO for', shortDesc: 'clear hierarchical trails helping both users and search crawlers', painPoint: 'visitors getting lost inside large real estate resource libraries' },
      { slug: 'cms-content-publishing-for', label: 'CMS Content Publishing for', shortDesc: 'easy admin workflows for publishing new guides and updating metadata', painPoint: 'waiting weeks on external agencies for small page edits' },
      { slug: 'accessible-web-design-for', label: 'Accessible Web Design for', shortDesc: 'high-contrast typography, keyboard support, and readable spacing', painPoint: 'low-contrast grey text that older homeowners struggle to read' },
      { slug: 'multi-device-qa-checklist-for', label: 'Multi-Device QA Checklist for', shortDesc: 'verifying crisp rendering across iOS, Android, tablets, and desktops', painPoint: 'broken buttons or horizontal scroll overflow on mobile browsers' },
      { slug: 'analytics-and-search-console-for', label: 'Analytics and Search Console for', shortDesc: 'measuring impressions, clicks, and top-converting real estate pages', painPoint: 'operating blind without knowing which keywords drive enquiries' },
    ],
    relatedTemplates: [
      'real estate website features for {seg}',
      'property website ux {intent}',
      'mobile real estate portal design',
      'realtor website conversion features',
    ],
    blogIntroLead: 'Smart, lightweight website features separate high-converting sites for {segDesc} from slow templates.',
    h2PrimaryTemplate: (kw, _seg) => `What Makes ${kw} Effective Without Hurting Speed`,
    h2StepsTemplate: (_kw, intent) => `Best Practices for Implementing ${intent}`,
    h2ActionTemplate: (seg) => `Clean Real Estate Engineering Built for ${seg}`,
    deliverableSet: (_intent, seg) => [
      `Clean, bloat-free feature architecture built for ${seg.toLowerCase()}`,
      'Crisp responsive layouts tested across mobile phones, tablets, and desktops',
      'Accessible typography, tabular pricing clarity, and fast media handling',
      'Built-in SEO metadata, sitemap sync, and direct enquiry management',
    ],
  },

  // ================= PILLAR 5: REALTOR GROWTH BLOG (500 SLUGS) =================
  {
    cluster: 'Realtor Growth Blog',
    priorityBase: 0.84,
    segments: REAL_ESTATE_SEGMENTS_CORE,
    intents: [
      { slug: 'digital-authority-playbook-for', label: 'Digital Authority Playbook for', shortDesc: 'positioning yourself as the go-to advisor through owned web content', painPoint: 'blending into a sea of interchangeable real estate profiles' },
      { slug: 'website-copywriting-guide-for', label: 'Website Copywriting Guide for', shortDesc: 'writing natural, client-first real estate messaging that converts', painPoint: 'stiff jargon-heavy bios that talk about the agent instead of client outcomes' },
      { slug: 'reducing-portal-dependence-for', label: 'Reducing Portal Dependence for', shortDesc: 'shifting gradually from rented portal leads to owned organic inquiries', painPoint: 'rising listing-portal fees eating into every commission check' },
      { slug: 'building-seller-trust-online-for', label: 'Building Seller Trust Online for', shortDesc: 'transparent process pages and clear visual presentation for homeowners', painPoint: 'skeptical sellers delaying mandates until they trust your professionalism' },
      { slug: 'real-estate-branding-tips-for', label: 'Real Estate Branding Tips for', shortDesc: 'cohesive typography, calm color systems, and memorable positioning', painPoint: 'mismatched visuals across business cards, social links, and websites' },
      { slug: 'content-calendar-strategy-for', label: 'Content Calendar Strategy for', shortDesc: 'consistent weekly blog publishing around real buyer questions', painPoint: 'starting a real estate blog and abandoning it after two posts' },
      { slug: 'navigational-brand-seo-for', label: 'Navigational Brand SEO for', shortDesc: 'reinforcing brand recall across every search result title and snippet', painPoint: 'prospects forgetting your agency name after comparing multiple sites' },
      { slug: 'online-reputation-strategy-for', label: 'Online Reputation Strategy for', shortDesc: 'presenting honest capabilities, process clarity, and consistent branding', painPoint: 'thin or inconsistent online profiles raising doubts before first contact' },
      { slug: 'educational-blog-topics-for', label: 'Educational Blog Topics for', shortDesc: 'high-utility buyer and seller articles that attract ready clients', painPoint: 'running out of practical real estate topics that actually rank' },
      { slug: 'solo-to-team-website-growth-for', label: 'Solo to Team Website Growth for', shortDesc: 'scaling a personal realtor website as your brokerage expands', painPoint: 'having to rebuild from scratch every time your business grows' },
      { slug: 'first-impression-web-audit-for', label: 'First Impression Web Audit for', shortDesc: 'evaluating what a property seller sees in the first ten seconds', painPoint: 'unnoticed visual flaws silently costing listing opportunities' },
      { slug: 'trust-signals-checklist-for', label: 'Trust Signals Checklist for', shortDesc: 'clear deliverables, honest pricing, and transparent process cues', painPoint: 'hype-filled claims that sophisticated real estate buyers ignore' },
      { slug: 'visual-storytelling-guide-for', label: 'Visual Storytelling Guide for', shortDesc: 'pairing clean architectural imagery with concise benefit explanations', painPoint: 'walls of unbroken text that mobile readers skip immediately' },
      { slug: 'buyer-journey-mapping-for', label: 'Buyer Journey Mapping for', shortDesc: 'aligning website pages with research, shortlist, and viewing stages', painPoint: 'only targeting ready-to-buy users while ignoring early researchers' },
      { slug: 'seller-journey-mapping-for', label: 'Seller Journey Mapping for', shortDesc: 'answering pricing, staging, and timeline questions on dedicated pages', painPoint: 'losing listing appointments to agents who educate homeowners earlier' },
      { slug: 'long-term-digital-asset-guide-for', label: 'Long-Term Digital Asset Guide for', shortDesc: 'treating your website and domain as appreciating business equity', painPoint: 'investing years into rented platforms whose rules change overnight' },
      { slug: 'modern-client-onboarding-web-for', label: 'Modern Client Onboarding Web for', shortDesc: 'setting clear expectations from the first website inquiry onward', painPoint: 'disorganized inquiry handoffs that slow down deal momentum' },
      { slug: 'differentiating-your-brand-for', label: 'Differentiating Your Brand for', shortDesc: 'standing apart through speed, clarity, and niche advisory depth', painPoint: 'competing solely on commission discounts instead of value' },
      { slug: 'sustainable-growth-systems-for', label: 'Sustainable Growth Systems for', shortDesc: 'combining clean web design, SEO blogs, and fast lead response', painPoint: 'chasing short-lived marketing fads that burn budget without ROI' },
      { slug: 'digital-readiness-guide-for', label: 'Digital Readiness Guide for', shortDesc: 'upgrading traditional real estate practices for search-first buyers', painPoint: 'losing tech-savvy millennial and investor clients to digital-first rivals' },
    ],
    relatedTemplates: [
      'realtor growth marketing for {seg}',
      'real estate brand authority {intent}',
      'realtor website content tips',
      'property advisor digital strategy',
    ],
    blogIntroLead: 'Modern property buyers and sellers evaluate {segDesc} online long before scheduling a meeting.',
    h2PrimaryTemplate: (kw, _seg) => `Building Lasting Credibility Through ${kw}`,
    h2StepsTemplate: (_kw, intent) => `Actionable Steps to Execute ${intent}`,
    h2ActionTemplate: (seg) => `How DeccanGrid Studio Helps ${seg} Stand Out Online`,
    deliverableSet: (_intent, seg) => [
      `Clear brand positioning and editorial layout tailored for ${seg.toLowerCase()}`,
      'Natural, jargon-free copy structured to answer buyer & seller questions',
      'Navigational brand reinforcement across every page title and meta snippet',
      '100% domain and content ownership that compounds in value every year',
    ],
  },

  // ================= PILLAR 6: COST, AUDIT & HIRING (500 SLUGS) =================
  {
    cluster: 'Cost, Audit & Hiring',
    priorityBase: 0.86,
    segments: REAL_ESTATE_SEGMENTS_CORE,
    intents: [
      { slug: 'website-design-cost-for', label: 'Website Design Cost for', shortDesc: 'transparent pricing breakdown without confusing agency retainers', painPoint: 'opaque agency quotes ranging wildly with hidden renewal charges' },
      { slug: 'affordable-9999-website-plan-for', label: 'Affordable ₹9,999 Website Plan for', shortDesc: 'our single flat ₹9,999 complete realtor website and SEO package', painPoint: 'overpaying tens of thousands for basic template installs' },
      { slug: 'how-to-hire-web-developer-for', label: 'How to Hire a Web Developer for', shortDesc: 'vetting speed, SEO knowledge, and full code ownership before paying', painPoint: 'hiring generic freelancers who disappear after launching broken sites' },
      { slug: 'diy-vs-custom-website-for', label: 'DIY vs Custom Website for', shortDesc: 'comparing drag-and-drop builders against clean SEO-engineered sites', painPoint: 'spending weekends fighting rigid website builders with poor Google rankings' },
      { slug: 'website-audit-checklist-for', label: 'Website Audit Checklist for', shortDesc: '15-point speed, mobile UX, SEO, and lead-capture self-inspection', painPoint: 'keeping an underperforming website live without knowing what is broken' },
      { slug: 'fast-7-day-website-launch-for', label: 'Fast 7-Day Website Launch for', shortDesc: 'streamlined 5-to-7-day website delivery without cutting corners', painPoint: 'three-month agency timelines delaying property launches and campaigns' },
      { slug: 'website-roi-breakdown-for', label: 'Website ROI Breakdown for', shortDesc: 'why closing a single deal pays back a ₹9,999 website many times over', painPoint: 'hesitating to upgrade online presence while losing high-commission deals' },
      { slug: 'fixed-price-web-design-for', label: 'Fixed-Price Web Design for', shortDesc: 'one honest all-in-one ₹9,999 plan with zero surprise add-ons', painPoint: 'scope creep and surprise invoices for basic SSL or SEO setup' },
      { slug: 'website-ownership-checklist-for', label: 'Website Ownership Checklist for', shortDesc: 'ensuring you retain 100% control over domain, files, and analytics', painPoint: 'proprietary platforms holding realtor websites hostage on cancellation' },
      { slug: 'seo-migration-checklist-for', label: 'SEO Migration Checklist for', shortDesc: 'upgrading an old realtor site cleanly while preserving rankings', painPoint: 'losing years of indexed URLs during a poorly planned platform switch' },
      { slug: 'choosing-best-web-agency-for', label: 'Choosing the Best Web Agency for', shortDesc: 'key questions realtors should ask before signing a website contract', painPoint: 'falling for flashy mockups that lack real SEO and lead capture' },
      { slug: 'website-speed-audit-guide-for', label: 'Website Speed Audit Guide for', shortDesc: 'diagnosing render-blocking assets and oversized property photos', painPoint: 'slow mobile pages silently pushing buyers back to search results' },
      { slug: 'budget-website-guide-for', label: 'Budget Website Guide for', shortDesc: 'getting architectural-grade quality at a lean ₹9,999 price point', painPoint: 'assuming professional real estate websites must cost a fortune' },
      { slug: 'website-maintenance-basics-for', label: 'Website Maintenance Basics for', shortDesc: 'keeping forms, metadata, sitemaps, and SSL healthy year-round', painPoint: 'broken contact forms silently dropping hot property enquiries' },
      { slug: 'agency-vs-freelancer-guide-for', label: 'Agency vs Freelancer Guide for', shortDesc: 'weighing accountability, turnaround time, and technical depth', painPoint: 'choosing between slow overpriced agencies and unreliable solo contractors' },
      { slug: 'pre-launch-website-checklist-for', label: 'Pre-Launch Website Checklist for', shortDesc: 'verifying meta tags, mobile layout, forms, and sitemap before going live', painPoint: 'launching unfinished sites with placeholder text and broken links' },
      { slug: 'website-package-comparison-for', label: 'Website Package Comparison for', shortDesc: 'why one transparent ₹9,999 plan beats confusing multi-tier upsells', painPoint: 'essential SEO features locked behind expensive enterprise tiers' },
      { slug: 'domain-and-hosting-guide-for', label: 'Domain and Hosting Guide for', shortDesc: 'picking clean memorable realtor domains and fast global hosting', painPoint: 'slow shared hosting undermining an otherwise well-designed site' },
      { slug: 'realtor-website-mistakes-for', label: 'Realtor Website Mistakes for', shortDesc: 'avoiding bloated sliders, weak headlines, and missing enquiry CTAs', painPoint: 'investing in visual fluff that fails to generate real conversations' },
      { slug: 'upgrading-outdated-website-for', label: 'Upgrading an Outdated Website for', shortDesc: 'modernizing legacy realtor sites into fast mobile lead engines', painPoint: 'embarrassing outdated pages hurting referrals and seller pitches' },
    ],
    relatedTemplates: [
      '9999 realtor website plan for {seg}',
      'real estate website pricing {intent}',
      'hire real estate web designer',
      'realtor website audit and launch',
    ],
    blogIntroLead: 'Smart {segDesc} evaluate websites on speed, SEO structure, ownership, and clear ROI—not inflated agency retainers.',
    h2PrimaryTemplate: (kw, _seg) => `Transparent Breakdown: ${kw}`,
    h2StepsTemplate: (_kw, intent) => `What to Check Before Investing in ${intent}`,
    h2ActionTemplate: (seg) => `One Flat ₹9,999 Website Plan Built for ${seg}`,
    deliverableSet: (_intent, seg) => [
      `Flat ₹9,999 all-in-one website plan designed for ${seg.toLowerCase()}`,
      'Up to 5 custom mobile-friendly pages launched in 5 – 7 business days',
      'Full technical SEO, schema markup, robots.txt, sitemap & Search Console',
      'Zero hidden lock-in — 100% ownership of your domain and website code',
    ],
  },
];

function buildSeoMetaDescription(primaryKeyword: string, intentShort: string): string {
  const full = `${primaryKeyword}: ${intentShort}. Launch a fast, SEO-ready real estate website for ₹9,999 | DeccanGrid Studio`;
  if (full.length <= 162) return full;
  const medium = `${primaryKeyword} — clean mobile-friendly real estate websites & realtor SEO for ₹9,999 | DeccanGrid Studio`;
  if (medium.length <= 162) return medium;
  return ensureBrandMeta(`${primaryKeyword} — fast ₹9,999 real estate websites & SEO`);
}

function generate3000Summaries(): SeoPageSummary[] {
  const summaries: SeoPageSummary[] = [];
  const usedSlugs = new Set<string>([
    '',
    'services',
    'work',
    'locations',
    'about',
    'contact',
    'admin',
    'api',
    'robots.txt',
    'sitemap.xml',
  ]);

  let seq = 1;
  for (const blueprint of PILLAR_BLUEPRINTS) {
    for (let iIdx = 0; iIdx < blueprint.intents.length; iIdx++) {
      const intent = blueprint.intents[iIdx];
      for (let sIdx = 0; sIdx < blueprint.segments.length; sIdx++) {
        const segment = blueprint.segments[sIdx];
        const rawSlug = `${intent.slug}-${segment.slug}`;
        const slugKey = usedSlugs.has(rawSlug) ? `${rawSlug}-guide` : rawSlug;
        usedSlugs.add(slugKey);

        const primaryKeyword = `${intent.label} ${segment.label}`;
        const metaTitle = ensureBrandMeta(primaryKeyword);
        const metaDescription = buildSeoMetaDescription(primaryKeyword, intent.shortDesc);

        const segLower = segment.label.toLowerCase();
        const intentLower = intent.label.toLowerCase().replace(/ for$/, '');
        const relatedKeywords = blueprint.relatedTemplates.map((tpl) =>
          tpl.replace('{seg}', segLower).replace('{intent}', intentLower)
        );

        const heroSummary = `${blueprint.blogIntroLead.replace('{segDesc}', segment.shortDesc)} Learn how ${primaryKeyword.toLowerCase()} eliminates ${segment.painPoint} and builds steady direct enquiries.`;

        const priority =
          seq <= 30
            ? 0.92
            : Math.max(0.72, Number((blueprint.priorityBase - (iIdx * 0.005)).toFixed(2)));

        summaries.push({
          id: `re-${String(seq).padStart(4, '0')}`,
          pageName: primaryKeyword,
          slug: `/${slugKey}`,
          slugKey,
          isCoreRoute: false,
          cluster: blueprint.cluster,
          priority,
          primaryKeyword,
          relatedKeywords,
          metaTitle,
          metaDescription,
          h1: `${primaryKeyword}: Complete Guide for Real Estate Growth`,
          heroSummary,
          areaFocus: segment.label,
          priceRange: SINGLE_PLAN_PRICE,
          timeline: STANDARD_TIMELINE,
          status: 'live',
          indexing: 'indexable',
          lastModified: LAUNCH_DATE,
          seedIndex: seq - 1,
          topicAngle: intent.label,
          segmentLabel: segment.label,
          intentType: intent.slug,
        });

        seq++;
      }
    }
  }

  return summaries;
}

export const SEO_3000_SUMMARIES: SeoPageSummary[] = generate3000Summaries();

export const CORE_WEBSITE_PAGES: SeoPageRecord[] = [
  {
    id: 'core-home',
    pageName: 'Home — Real Estate Website Design',
    slug: '/',
    slugKey: '',
    isCoreRoute: true,
    cluster: 'Core Website',
    priority: 1.0,
    primaryKeyword: 'Real Estate Website Design for Realtors',
    relatedKeywords: [
      'website design for real estate agents',
      'realtor website developer',
      'real estate seo agency',
      '9999 realtor website plan',
    ],
    metaTitle: 'Real Estate Website Design for Realtors | DeccanGrid Studio',
    metaDescription:
      'Get a complete, mobile-friendly, SEO-ready real estate website for ₹9,999. Built for realtors, brokers, and property advisors to win leads | DeccanGrid Studio',
    h1: 'Complete real estate website for ₹9,999 — built to win buyers & sellers',
    heroSummary:
      'Take your real estate practice online with a fast, mobile-friendly website engineered to rank on Google and capture exclusive buyer and seller enquiries.',
    areaFocus: 'Realtors & Property Advisors',
    priceRange: SINGLE_PLAN_PRICE,
    timeline: STANDARD_TIMELINE,
    deliverables: [
      'Complete 5-page mobile-friendly realtor website for ₹9,999',
      'Real estate SEO architecture, schema markup & dynamic sitemap',
      'Direct buyer & seller enquiry capture forms',
      '100% ownership of your domain, files, and website code',
    ],
    sections: [
      {
        h2: 'Web Design & Organic SEO Engineered for Real Estate Professionals',
        paragraphs: [
          'DeccanGrid Studio builds clean, high-trust websites for independent realtors, property consultants, luxury specialists, commercial brokers, and developers.',
          'Every build focuses on fast smartphone performance, organic search clarity, and direct lead capture without recurring portal lock-in.',
        ],
      },
    ],
    faqs: [],
    internalLinks: [
      {
        href: '/website-design-for-realtors',
        anchorText: 'Website Design for Realtors',
        context: 'Core pillar',
      },
      {
        href: '/seo-strategy-for-real-estate-agents',
        anchorText: 'SEO Strategy for Real Estate Agents',
        context: 'Realtor SEO',
      },
      {
        href: '/buyer-lead-generation-for-realtors',
        anchorText: 'Buyer Lead Generation for Realtors',
        context: 'Lead generation',
      },
      {
        href: '/services',
        anchorText: 'View the ₹9,999 Realtor Website Plan',
        context: 'Pricing',
      },
    ],
    ctaHeadline: 'Launch your ₹9,999 real estate website',
    ctaSubtext: 'Share your brokerage focus and receive a clear 5–7 day launch plan.',
    status: 'live',
    indexing: 'indexable',
    lastModified: LAUNCH_DATE,
  },
  {
    id: 'core-services',
    pageName: '₹9,999 Realtor Website Plan',
    slug: '/services',
    slugKey: 'services',
    isCoreRoute: true,
    cluster: 'Core Website',
    priority: 0.95,
    primaryKeyword: 'Realtor Website Design Services',
    relatedKeywords: [
      '9999 real estate website package',
      'custom website for real estate brokers',
      'realtor seo setup services',
      'property website development',
    ],
    metaTitle: 'Realtor Website Design Services | DeccanGrid Studio',
    metaDescription:
      'One simple ₹9,999 real estate website and SEO plan for realtors and brokers — mobile-friendly pages, Google SEO, and direct lead capture | DeccanGrid Studio',
    h1: 'One simple ₹9,999 realtor website plan — no confusing tiers',
    heroSummary:
      'Every realtor, broker, and property advisor gets clean mobile design, real estate SEO setup, and 100% ownership for one flat price.',
    areaFocus: 'All Real Estate Segments',
    priceRange: SINGLE_PLAN_PRICE,
    timeline: STANDARD_TIMELINE,
    deliverables: [
      'Up to 5 custom mobile-friendly real estate website pages',
      'Real estate SEO structure, JSON-LD schema & Search Console setup',
      'Direct buyer & seller enquiry form with fast mobile UX',
      '100% ownership of your domain, files, and website code',
    ],
    sections: [
      {
        h2: 'Everything a Realtor Needs Under One Clear Price',
        paragraphs: [
          'Skip multi-tier agency upsells and recurring builder lock-in. Our ₹9,999 plan includes everything needed to look credible, rank cleanly on Google, and capture direct enquiries.',
        ],
      },
    ],
    faqs: [],
    internalLinks: [
      {
        href: '/affordable-9999-website-plan-for-realtors',
        anchorText: 'Affordable ₹9,999 Website Plan for Realtors',
        context: 'Pricing guide',
      },
      {
        href: '/website-design-for-real-estate-agents',
        anchorText: 'Website Design for Real Estate Agents',
        context: 'Agent web design',
      },
      {
        href: '/seo-strategy-for-realtors',
        anchorText: 'SEO Strategy for Realtors',
        context: 'Organic traffic',
      },
    ],
    ctaHeadline: 'Book your ₹9,999 realtor website',
    ctaSubtext: 'Ready to launch in 5–7 business days with full ownership.',
    status: 'live',
    indexing: 'indexable',
    lastModified: LAUNCH_DATE,
  },
  {
    id: 'core-work',
    pageName: 'Real Estate Website Solutions',
    slug: '/work',
    slugKey: 'work',
    isCoreRoute: true,
    cluster: 'Core Website',
    priority: 0.85,
    primaryKeyword: 'Real Estate Website Solutions & Layouts',
    relatedKeywords: [
      'luxury real estate website showcase',
      'commercial broker website layout',
      'residential realtor website design',
      'property developer web portal',
    ],
    metaTitle: 'Real Estate Website Solutions & Layouts | DeccanGrid Studio',
    metaDescription:
      'Explore clean website solutions crafted for residential realtors, luxury estate specialists, commercial brokers, and property developers | DeccanGrid Studio',
    h1: 'Website solutions tailored for real estate niches',
    heroSummary:
      'Clean digital storefronts, property showcase layouts, and buyer/seller enquiry flows tailored for every branch of real estate.',
    areaFocus: 'Residential, Luxury & Commercial Real Estate',
    priceRange: SINGLE_PLAN_PRICE,
    timeline: STANDARD_TIMELINE,
    deliverables: [
      'Residential Realtor & Listing Agent Websites',
      'Luxury Villa & Estate Showcase Sites',
      'Commercial Brokerage & Developer Project Websites',
    ],
    sections: [
      {
        h2: 'Focused on Speed, Clarity & Exclusive Property Enquiries',
        paragraphs: [
          'Every real estate layout is built for fast mobile browsing, architectural visual restraint, and friction-free consultation booking.',
        ],
      },
    ],
    faqs: [],
    internalLinks: [
      {
        href: '/website-design-for-luxury-real-estate-agents',
        anchorText: 'Website Design for Luxury Real Estate Agents',
        context: 'Luxury niche',
      },
      {
        href: '/website-design-for-commercial-real-estate-brokers',
        anchorText: 'Website Design for Commercial Real Estate Brokers',
        context: 'Commercial niche',
      },
      {
        href: '/property-showcase-website-for-real-estate-developers',
        anchorText: 'Property Showcase Website for Real Estate Developers',
        context: 'Developers',
      },
    ],
    ctaHeadline: 'Want a clean website built for your real estate niche?',
    ctaSubtext: 'Launch in 5–7 business days under our flat ₹9,999 plan.',
    status: 'live',
    indexing: 'indexable',
    lastModified: LAUNCH_DATE,
  },
  {
    id: 'core-locations',
    pageName: '3,000 Realtor SEO Guides & Blog Library',
    slug: '/locations',
    slugKey: 'locations',
    isCoreRoute: true,
    cluster: 'Core Website',
    priority: 0.92,
    primaryKeyword: 'Real Estate SEO & Web Design Guides for Realtors',
    relatedKeywords: [
      'realtor seo blog library',
      'real estate web design guides',
      'property lead generation playbooks',
      'realtor marketing articles',
    ],
    metaTitle: 'Real Estate SEO & Web Design Guides for Realtors | DeccanGrid Studio',
    metaDescription:
      'Browse 3,000 search-intent SEO guides covering real estate website design, realtor SEO, buyer & seller lead generation, and property UX | DeccanGrid Studio',
    h1: '3,000 Real Estate SEO & Website Design Guides for Realtors',
    heroSummary:
      'Explore practical, search-intent playbooks written for realtors, brokers, listing agents, commercial advisors, and property developers.',
    areaFocus: 'All Real Estate Niches',
    priceRange: SINGLE_PLAN_PRICE,
    timeline: 'Live blog library',
    deliverables: [
      '500 Realtor Web Design & Architecture Guides',
      '500 Realtor SEO & Organic Google Traffic Guides',
      '500 Real Estate Buyer & Seller Lead Generation Guides',
      '500 Property Website Features & UX Playbooks',
      '500 Realtor Branding & Growth Blog Articles',
      '500 Website Cost, Audit & Hiring Guides',
    ],
    sections: [
      {
        h2: 'Structured Real Estate Knowledge Across 6 Core Pillars',
        paragraphs: [
          'Use the pillar tabs and instant search below to jump straight to your exact real estate niche, SEO question, or website planning guide.',
        ],
      },
    ],
    faqs: [],
    internalLinks: [
      {
        href: '/website-design-for-realtors',
        anchorText: 'Website Design for Realtors',
        context: 'Design pillar',
      },
      {
        href: '/seo-strategy-for-real-estate-agents',
        anchorText: 'SEO Strategy for Real Estate Agents',
        context: 'SEO pillar',
      },
      {
        href: '/buyer-lead-generation-for-realtors',
        anchorText: 'Buyer Lead Generation for Realtors',
        context: 'Leads pillar',
      },
    ],
    ctaHeadline: 'Ready to turn real estate searches into exclusive leads?',
    ctaSubtext: 'Book our flat ₹9,999 realtor website plan today.',
    status: 'live',
    indexing: 'indexable',
    lastModified: LAUNCH_DATE,
  },
  {
    id: 'core-about',
    pageName: 'About DeccanGrid Studio',
    slug: '/about',
    slugKey: 'about',
    isCoreRoute: true,
    cluster: 'Core Website',
    priority: 0.8,
    primaryKeyword: 'About Real Estate Web Design Studio',
    relatedKeywords: [
      'DeccanGrid Studio real estate websites',
      'realtor website design agency',
      'property seo specialists',
      'real estate web engineers',
    ],
    metaTitle: 'About Real Estate Web Design Studio | DeccanGrid Studio',
    metaDescription:
      'Learn about DeccanGrid Studio — a dedicated web design and SEO studio helping realtors, brokers, and developers launch ₹9,999 websites | DeccanGrid Studio',
    h1: 'A web design studio focused on real estate growth',
    heroSummary:
      'We help independent realtors, brokerages, and developers replace slow templates with fast, search-ready websites they own completely.',
    areaFocus: 'Realtors & Real Estate Agencies',
    priceRange: SINGLE_PLAN_PRICE,
    timeline: 'Monday – Saturday, 9:30 AM – 7:00 PM',
    deliverables: [
      'Direct collaboration with the engineers building your realtor site',
      'Deep focus on buyer/seller conversion flows and organic SEO',
      '100% ownership of domains, codebases, and analytics',
    ],
    sections: [
      {
        h2: 'Built Around Speed, Visual Restraint & Organic Search',
        paragraphs: [
          'We focus exclusively on clean engineering, fast smartphone performance, transparent ₹9,999 pricing, and search-ready structure for real estate professionals.',
        ],
      },
    ],
    faqs: [],
    internalLinks: [
      {
        href: '/website-design-for-realtors',
        anchorText: 'Website Design for Realtors',
        context: 'Core service',
      },
      {
        href: '/contact',
        anchorText: 'Start Your Realtor Website',
        context: 'Enquiry form',
      },
    ],
    ctaHeadline: 'Ready to upgrade your real estate website?',
    ctaSubtext: 'Send a quick note through our enquiry form for a 5–7 day launch schedule.',
    status: 'live',
    indexing: 'indexable',
    lastModified: LAUNCH_DATE,
  },
  {
    id: 'core-contact',
    pageName: 'Contact & Start Your Website',
    slug: '/contact',
    slugKey: 'contact',
    isCoreRoute: true,
    cluster: 'Core Website',
    priority: 0.9,
    primaryKeyword: 'Contact Real Estate Web Designer',
    relatedKeywords: [
      'book 9999 realtor website',
      'real estate website consultation',
      'realtor seo enquiry',
      'hire property web developer',
    ],
    metaTitle: 'Contact Real Estate Web Designer | DeccanGrid Studio',
    metaDescription:
      'Contact DeccanGrid Studio to launch your ₹9,999 real estate website or request a realtor SEO review for your brokerage or agency | DeccanGrid Studio',
    h1: 'Start your real estate website or SEO project',
    heroSummary:
      'Share your real estate niche and goals below and we will reply promptly with a simple launch schedule for our ₹9,999 plan.',
    areaFocus: 'Realtors, Brokers & Developers',
    priceRange: SINGLE_PLAN_PRICE,
    timeline: 'Prompt reply during business hours',
    deliverables: [
      'Clear 5–7 day website launch roadmap under our ₹9,999 plan',
      'Practical review of your current site and search visibility',
      'Full deliverable breakdown before kickoff',
    ],
    sections: [
      {
        h2: 'Send Your Real Estate Project Brief',
        paragraphs: [
          'Fill out the short enquiry form on this page and our team will respond with next steps tailored to your real estate specialty.',
        ],
      },
    ],
    faqs: [],
    internalLinks: [
      {
        href: '/website-design-cost-for-realtors',
        anchorText: 'Website Design Cost for Realtors',
        context: 'Pricing breakdown',
      },
      {
        href: '/website-audit-checklist-for-realtors',
        anchorText: 'Website Audit Checklist for Realtors',
        context: 'Self-audit guide',
      },
    ],
    ctaHeadline: 'Request your ₹9,999 realtor website',
    ctaSubtext: 'Monday to Saturday, 9:30 AM – 7:00 PM.',
    status: 'live',
    indexing: 'indexable',
    lastModified: LAUNCH_DATE,
  },
];

const CORE_PAGE_MAP = new Map<string, SeoPageRecord>(
  CORE_WEBSITE_PAGES.map((p) => [p.slugKey, p])
);

const BLUEPRINT_BY_CLUSTER = new Map<SeoCluster, PillarBlueprint>(
  PILLAR_BLUEPRINTS.map((b) => [b.cluster, b])
);

/**
 * Deterministically materializes a full, natural, publication-grade SEO blog article
 * (H1, H2s, H3s, FAQs, deliverables, contextual internal links) from a lightweight
 * SeoPageSummary. Keeps memory footprint tiny while powering all 3,000 blog pages.
 */
export function materializeSeoPage(summary: SeoPageSummary): SeoPageRecord {
  if (summary.isCoreRoute) {
    const core = CORE_PAGE_MAP.get(summary.slugKey);
    if (core) {
      return { ...core, ...summary };
    }
  }

  const blueprint =
    BLUEPRINT_BY_CLUSTER.get(summary.cluster) ?? PILLAR_BLUEPRINTS[0];
  const idx = summary.seedIndex ?? 0;
  const intentObj =
    blueprint.intents[Math.floor((idx % 500) / blueprint.segments.length)] ??
    blueprint.intents[0];
  const segObj =
    blueprint.segments[idx % blueprint.segments.length] ??
    blueprint.segments[0];

  const kw = summary.primaryKeyword;
  const segLabel = summary.segmentLabel || segObj.label;
  const intentLabel = (summary.topicAngle || intentObj.label).replace(/ for$/, '');

  const sections: SeoSectionBlock[] = [
    {
      h2: blueprint.h2PrimaryTemplate(kw, segLabel),
      paragraphs: [
        `Today’s property buyers, home sellers, and real estate investors almost always research advisors on Google before initiating a call or booking a site visit. For ${segObj.shortDesc}, the biggest bottleneck is ${segObj.painPoint}.`,
        `Investing in ${kw.toLowerCase()} solves this directly by combining ${intentObj.shortDesc} with clear next steps. Instead of competing inside noisy third-party listing directories where your brand sits beside rival ads, your own website establishes authority from the very first click.`,
      ],
      subpoints: [
        {
          h3: `Eliminating Friction Around ${intentLabel}`,
          detail: `Most real estate sites underperform because of ${intentObj.painPoint}. Addressing this cleanly through fast mobile layouts and direct copy immediately improves both search engagement and enquiry quality.`,
        },
        {
          h3: `Built Around Real ${segLabel} Buyer & Seller Intent`,
          detail: `Every heading, service summary, and call-to-action speaks directly to what prospective clients want to confirm: expertise, responsiveness, process clarity, and an effortless way to start a conversation.`,
        },
        {
          h3: 'Navigational Brand Trust & Long-Term Equity',
          detail: `Pairing strong topical keywords with consistent brand signaling across every page title and description helps prospects remember your name and return directly when they are ready to transact.`,
        },
      ],
    },
    {
      h2: blueprint.h2StepsTemplate(kw, intentLabel),
      paragraphs: [
        `Executing ${kw.toLowerCase()} does not require bloated enterprise software or months of agency back-and-forth. A disciplined four-part architecture consistently outperforms complex template builds across both organic search and lead conversion.`,
      ],
      subpoints: [
        {
          h3: '1. Clean Semantic Heading & URL Hierarchy',
          detail: `Use one focused H1 targeting your core search intent, supported by logical H2 and H3 subtopics, clean canonical URLs, and descriptive internal links connecting related buyer and seller guides.`,
        },
        {
          h3: '2. Sub-2-Second Mobile Reading Experience',
          detail: `Because most real estate research happens on smartphones between appointments, crisp typography, compressed architectural visuals, and tap-friendly spacing keep visitors reading instead of bouncing.`,
        },
        {
          h3: '3. Friction-Free 24/7 Enquiry Capture',
          detail: `Place a concise, four-field consultation form alongside every key service explanation and blog guide so motivated buyers, sellers, and investors can reach out even after office hours.`,
        },
      ],
    },
    {
      h2: blueprint.h2ActionTemplate(segLabel),
      paragraphs: [
        `Whether you are launching your first independent real estate website or replacing a slow legacy template, DeccanGrid Studio builds complete, search-ready websites for ${segLabel.toLowerCase()} under one straightforward ₹9,999 all-in-one plan.`,
        `Within 5 to 7 business days, your site goes live with up to 5 tailored mobile-friendly pages, real estate JSON-LD schema, SSL security, dynamic XML sitemap, Google Search Console readiness, and 100% ownership of your domain and source code.`,
      ],
    },
  ];

  const faqs: SeoFaq[] = [
    {
      question: `How much does a complete website covering ${kw.toLowerCase()} cost?`,
      answer: `Our all-in-one real estate website plan is a flat ${summary.priceRange} with zero hidden lock-in or confusing multi-tier upsells.`,
    },
    {
      question: `How fast can DeccanGrid Studio launch a website for ${segLabel.toLowerCase()}?`,
      answer: `Standard turnaround is ${summary.timeline} once your agency focus and page details are shared—including mobile QA, SEO metadata, and XML sitemap setup.`,
    },
    {
      question: `Do I get full ownership and SEO readiness with the ${summary.priceRange} plan?`,
      answer: `Yes. You retain 100% ownership of your domain, files, and website code, with clean meta titles, descriptions, schema markup, and Search Console setup included from day one.`,
    },
  ];

  // Build 6 deterministic contextual internal links (same pillar + cross-pillar + directory)
  const internalLinks: InternalLinkItem[] = [];
  const added = new Set<string>([summary.slugKey]);
  const total = SEO_3000_SUMMARIES.length;

  const pushSummaryLink = (target: SeoPageSummary | undefined, context: string) => {
    if (!target || added.has(target.slugKey)) return;
    added.add(target.slugKey);
    internalLinks.push({
      href: target.slug,
      anchorText: target.primaryKeyword,
      context,
    });
  };

  if (total > 0) {
    // 2 nearby guides in the same pillar
    const pillarStart = Math.floor(idx / 500) * 500;
    pushSummaryLink(
      SEO_3000_SUMMARIES[pillarStart + ((idx + 1) % 500)],
      summary.cluster
    );
    pushSummaryLink(
      SEO_3000_SUMMARIES[pillarStart + ((idx + 25) % 500)],
      summary.cluster
    );
    // 2 cross-pillar guides targeting the exact same real estate segment
    const nextPillarStart = (pillarStart + 500) % total;
    const prevPillarStart = (pillarStart + 1000) % total;
    pushSummaryLink(
      SEO_3000_SUMMARIES[nextPillarStart + (idx % 500)],
      'Related Pillar'
    );
    pushSummaryLink(
      SEO_3000_SUMMARIES[prevPillarStart + (idx % 500)],
      'Realtor Growth'
    );
    // 1 flagship pillar anchor
    pushSummaryLink(SEO_3000_SUMMARIES[0], 'Core Realtor Guide');
  }

  internalLinks.push({
    href: '/locations',
    anchorText: 'Browse All 3,000 Realtor SEO Guides',
    context: 'Full Blog Library',
  });

  return {
    ...summary,
    deliverables: blueprint.deliverableSet(intentLabel, segLabel),
    sections,
    faqs,
    internalLinks: internalLinks.slice(0, 6),
    ctaHeadline: `Launch your ₹9,999 website for ${segLabel}`,
    ctaSubtext:
      'Share your real estate specialty and get a clear 5–7 day launch timeline.',
  };
}

export const ALL_INITIAL_SUMMARIES: SeoPageSummary[] = [
  ...CORE_WEBSITE_PAGES.map(
    ({
      id,
      pageName,
      slug,
      slugKey,
      isCoreRoute,
      cluster,
      priority,
      primaryKeyword,
      relatedKeywords,
      metaTitle,
      metaDescription,
      h1,
      heroSummary,
      areaFocus,
      priceRange,
      timeline,
      status,
      indexing,
      lastModified,
    }): SeoPageSummary => ({
      id,
      pageName,
      slug,
      slugKey,
      isCoreRoute,
      cluster,
      priority,
      primaryKeyword,
      relatedKeywords,
      metaTitle,
      metaDescription,
      h1,
      heroSummary,
      areaFocus,
      priceRange,
      timeline,
      status,
      indexing,
      lastModified,
    })
  ),
  ...SEO_3000_SUMMARIES,
];
