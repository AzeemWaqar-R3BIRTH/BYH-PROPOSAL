export type GrowthCategory = 'all' | 'demand' | 'creative' | 'discovery' | 'conversion';

export interface MaterialDivision {
  id: 'wood' | 'metal' | 'fibreglass' | 'glass';
  name: string;
  craftFocus: string;
  digitalOpportunity: string;
  materialTone: string;
}

export interface GrowthLayer {
  id: string;
  number: string;
  name: string;
  shortTitle: string;
  category: Exclude<GrowthCategory, 'all'>;
  categoryLabel: string;
  classification: string;
  problemSolved: string;
  executionStrategy: string;
  monthlyActivities: string[];
  commercialContribution: string;
  measurementIndicators: string[];
  blueprintCoords: { x: number; y: number };
  connectedTo: string[];
}

export interface CompetitorProfile {
  id: string;
  name: string;
  tier: 'National Scale' | 'Lifestyle Retail' | 'Luxury Bespoke' | 'Boutique Turnkey';
  locationContext: string;
  positioning: string;
  competitiveAdvantage: string;
  marketOpportunity: string;
  counterStrategy: string;
  digitalMaturity: {
    websiteCatalog: string;
    reelsAndVideo: string;
    localDiscovery: string;
    customFabrication: string;
  };
}

export interface AddOnOption {
  id: string;
  name: string;
  cadence: 'One Time' | 'Monthly';
  pkrRange: [number, number];
  summary: string;
}

export const AGENCY_CONFIG = {
  name: 'Rex Media',
  website: 'https://www.rexmedia.ae',
  email: 'contact@rexmedia.ae',
  phoneDisplay: '+92 310 290 8090',
  phoneLink: 'tel:+923102908090',
  whatsappUrl: 'https://wa.me/923102908090',
  instagramHandle: '@rexmedia.ae',
  instagramUrl: 'https://www.instagram.com/rexmedia.ae/',
  logoPath: './assets/logos/rexmedia-ivory.png',
  logoLightPath: './assets/logos/rexmedia-dark.png',
} as const;

export const CLIENT_PROFILE = {
  name: 'B.Y.H World',
  fullName: 'Build Your Home World',
  tagline: 'Create Your Dream Space',
  industry: 'Bespoke Interior Design, Furniture & Architectural Fabrication',
  city: 'Karachi',
  country: 'Pakistan',
  targetMarket: 'Residential villas, apartments, and commercial interiors across DHA, Clifton, and greater Karachi',
  businessModel: 'B2C Turnkey Home Interiors & B2B Architectural/Commercial Fabrication',
  website: 'https://byhworld.com',
  instagramHandle: '@byhworld',
  instagramUrl: 'https://www.instagram.com/byhworld/',
  logoPath: './assets/logos/byh-dark.png',
  logoLightPath: './assets/logos/byh-light.png',
  targetSubdomain: 'byhworld.rexmedia.ae',
  engagementDuration: '6 Month Initial Growth Partnership (90 Day Foundation Sprint and Scale Phase)',
} as const;

export const MATERIAL_DIVISIONS: MaterialDivision[] = [
  {
    id: 'wood',
    name: 'Wood Division',
    craftFocus: 'Bespoke solid wood furniture, architectural panelling, custom cabinetry, and veneer joinery.',
    digitalOpportunity: 'Showcase grain selection, joinery tolerances, and room by room timber transformations through macro reels and interactive lookbooks.',
    materialTone: '#8C6239',
  },
  {
    id: 'metal',
    name: 'Metal Division',
    craftFocus: 'Precision brass, blackened steel, architectural partitions, structural frames, and bespoke hardware.',
    digitalOpportunity: 'Highlight fabrication tolerances, brushed gold finishes, and custom structural detailing that off the shelf retailers cannot replicate.',
    materialTone: '#C8942B',
  },
  {
    id: 'fibreglass',
    name: 'Fibreglass Division',
    craftFocus: 'Sculpted architectural forms, weather resilient custom features, and bespoke organic interior contours.',
    digitalOpportunity: 'Educate architects and developers on lightweight, moldable structural freedom rarely offered under the same roof as fine woodworking.',
    materialTone: '#5C5852',
  },
  {
    id: 'glass',
    name: 'Glass Division',
    craftFocus: 'Fluted, smoked, tempered, and structural glass partitions, mirrors, balustrades, and illuminated showcases.',
    digitalOpportunity: 'Demonstrate spatial light play and seamless metal and glass integration for modern villas, penthouses, and corporate offices.',
    materialTone: '#4E6B73',
  },
];

export const CHAPTER_01_CONSEQUENCES = [
  {
    title: 'High Value Prospects Default to National Showrooms',
    detail:
      'When Karachi homeowners and architects search online for custom interiors, established brands with active digital catalogues capture early consideration before discovering B.Y.H World.',
  },
  {
    title: 'Four Division Capability Stays Invisible',
    detail:
      'Without a structured digital showroom, clients cannot immediately grasp how rare it is to commission Wood, Metal, Fibreglass, and Glass fabrication from one accountable partner.',
  },
  {
    title: 'Byhworld.com Leaves Search & AI Discovery Uncaptured',
    detail:
      'An underbuilt web presence prevents Google Search, Google Maps, and AI answer engines from matching B.Y.H World to high intent queries like custom furniture or interior fabrication in Karachi.',
  },
  {
    title: 'Enquiries Arrive Unqualified via Generic Messages',
    detail:
      'Without guided project scoping before a client messages on Instagram or WhatsApp, consultations spend valuable senior time filtering mismatched budgets instead of closing turnkey projects.',
  },
];

export const CHAPTER_01_GAINS = [
  {
    title: 'Immediate Luxury Positioning Parity',
    detail:
      'Align every touchpoint across Reels, digital portfolio, and consultation decks with the black and gold architectural authority already present in the B.Y.H World mark.',
  },
  {
    title: 'Four Material Showcase Architecture',
    detail:
      'Present Wood, Metal, Fibreglass, and Glass as an integrated specification system so architects and homeowners commission complete spaces rather than isolated pieces.',
  },
  {
    title: 'Structured Inbound Consultation Pipeline',
    detail:
      'Replace ad hoc social inquiries with a dedicated digital showroom and WhatsApp scoping flow that captures room type, timeline, and material preferences upfront.',
  },
  {
    title: 'Compounding Local & Trade Authority',
    detail:
      'Build verifiable visibility across Karachi search results, Google Business Profile, and DHA or Clifton interior design networks.',
  },
];

export const AUDIT_ASSETS_BUILT = [
  {
    title: 'Integrated Four Material Fabrication Model',
    evidence: 'Verified multi division scope across Wood, Metal, Fibreglass, and Glass.',
    whyItMatters:
      'Most Karachi competitors either retail mass produced wood furniture or subcontract metalwork and glazing separately. Integrated execution is B.Y.H World’s strongest commercial differentiator.',
  },
  {
    title: 'Distinctive Architectural Black & Gold Brand Mark',
    evidence: 'Official B.Y.H World identity ("Create Your Dream Space") with pitched roof architectural typography.',
    whyItMatters:
      'The visual identity already signals bespoke residential luxury and craftsmanship, giving Rex Media a coherent foundation to extend across web, video, and print without a costly rebrand.',
  },
  {
    title: 'Active Social Footprint (@byhworld)',
    evidence: 'Established Instagram presence serving as the brand’s primary visual showcase.',
    whyItMatters:
      'Provides an existing social destination where architectural walkthroughs, workshop craft stories, and paid demand campaigns can immediately compound reach.',
  },
  {
    title: 'Direct Consultative Project Delivery',
    evidence: 'Operates via bespoke client consulting and multi division project execution in Karachi.',
    whyItMatters:
      'High ticket custom interior work thrives on trust and direct consultation, creating a clear path from digital discovery to showroom or site meetings.',
  },
];

export const AUDIT_OPPORTUNITIES = [
  {
    title: 'Digital Showroom Transformation (byhworld.com)',
    status: 'Verified Opportunity',
    observation:
      'Public web indexing indicates byhworld.com currently displays a minimal updating landing state rather than a full multi division showcase.',
    commercialImpact:
      'Building dedicated Wood, Metal, Fibreglass, and Glass project galleries with specification enquiry forms converts social curiosity into measurable project consultations.',
  },
  {
    title: 'Local Search & Google Business Profile Presence',
    status: 'Verified Opportunity',
    observation:
      'Public address, Google Maps pin, and indexed customer reviews are not prominently surfaced in standard local searches for B.Y.H World.',
    commercialImpact:
      'Verifying Google Business Profile details and structuring review collection captures homeowners actively searching for custom furniture and interiors in Karachi.',
  },
  {
    title: 'Workshop to Space Video Storytelling',
    status: 'Requires Account Audit Confirmation',
    observation:
      'High craft fabrication brands often underdocument raw joinery, metalwork finishing, and glass installation before handover.',
    commercialImpact:
      'Short form Reels pairing raw material craftsmanship with finished luxury rooms justify premium custom pricing far better than static product summaries.',
  },
  {
    title: 'Architect & Interior Designer B2B Pipeline',
    status: 'Requires Internal Pipeline Confirmation',
    observation:
      'No dedicated trade specification portal or B2B sample kit request workflow is publicly visible.',
    commercialImpact:
      'Recurring trade partnerships with Karachi architects and boutique studios provide predictable multi room fabrication contracts alongside B2C homeowners.',
  },
];

export const COMPETITORS: CompetitorProfile[] = [
  {
    id: 'interwood',
    name: 'Interwood',
    tier: 'National Scale',
    locationContext: 'Karachi origin (Est. 1974) · Nationwide showrooms & ecommerce',
    positioning:
      'Pakistan’s benchmark corporate scale furniture, modular kitchen, and wardrobe manufacturer emphasizing durability and urban functionality.',
    competitiveAdvantage:
      'Expansive digital catalog (interwood.pk), AR visualization tools, standardized modular kitchens and wardrobes, and multi decade household trust.',
    marketOpportunity:
      'Standardized modular catalog leaves discerning clients wanting truly bespoke mixed material detailing across custom brass, fluted glass, and sculpted fibreglass.',
    counterStrategy:
      'Position B.Y.H World as the custom multi material atelier for bespoke commissions that standardized factory catalogs cannot build.',
    digitalMaturity: {
      websiteCatalog: 'Full ecommerce & AR',
      reelsAndVideo: 'Consistent corporate campaigns',
      localDiscovery: 'High nationwide search authority',
      customFabrication: 'Modular & standardized systems',
    },
  },
  {
    id: 'habitt',
    name: 'Habitt',
    tier: 'Lifestyle Retail',
    locationContext: 'Karachi headquartered (Est. 2001) · Clifton / DHA / Shahrah e Faisal retail footprint',
    positioning:
      'Accessible, contemporary lifestyle furniture and home decor tailored for young households and modern apartments.',
    competitiveAdvantage:
      'High frequency seasonal promotions, ready to buy price transparency, vibrant social media cadence, and broad decor assortment.',
    marketOpportunity:
      'Mid market ready made focus creates clear headroom above Habitt for clients investing in heirloom grade custom interiors and architectural finishes.',
    counterStrategy:
      'Highlight structural material depth across solid joinery, custom metal fabrication, and architectural glazing targeted at villa and commercial budgets.',
    digitalMaturity: {
      websiteCatalog: 'Active retail ecommerce',
      reelsAndVideo: 'High frequency lifestyle Reels',
      localDiscovery: 'Strong retail brand recall',
      customFabrication: 'Limited to ready made stock',
    },
  },
  {
    id: 'chenone',
    name: 'ChenOne / ChenOne Studio',
    tier: 'Lifestyle Retail',
    locationContext: 'Major Pakistani retail & luxury home textile and furniture group',
    positioning:
      'Bridges traditional grandeur and upscale Studio home styling across furniture, textiles, and curated decor.',
    competitiveAdvantage:
      'Cross category home ecosystem (bedding, accessories, formal dining and bedroom sets) and strong family household brand recognition.',
    marketOpportunity:
      'Broad lifestyle retail lacks specialized architectural fabrication across metal, glass, and fibreglass structural elements.',
    counterStrategy:
      'Emphasize turnkey architectural integration covering custom partitions, statement staircases and panelling, and bespoke furniture engineered to exact room dimensions.',
    digitalMaturity: {
      websiteCatalog: 'Retail & Studio storefront',
      reelsAndVideo: 'Seasonal collection showcases',
      localDiscovery: 'Established retail directories',
      customFabrication: 'Catalog collections',
    },
  },
  {
    id: 'renaissance',
    name: 'Renaissance (DHA Phase 6)',
    tier: 'Luxury Bespoke',
    locationContext: 'DHA Phase 6, Karachi · High end residential clientele',
    positioning:
      'White glove luxury furniture boutique known for solid teak, Italian marble, and hand upholstered contemporary pieces.',
    competitiveAdvantage:
      'Prime DHA Phase 6 physical presence, curated luxury showroom aesthetic, and high net worth residential clientele.',
    marketOpportunity:
      'Focused primarily on luxury furniture pieces rather than four division architectural fabrication including fibreglass and structural glass systems.',
    counterStrategy:
      'Deploy targeted DHA and Clifton video campaigns demonstrating complete room fabrication that unifies furniture, metal accents, glass, and custom surfaces.',
    digitalMaturity: {
      websiteCatalog: 'Curated boutique showcase',
      reelsAndVideo: 'Luxury product highlights',
      localDiscovery: 'Strong DHA Phase 6 presence',
      customFabrication: 'Bespoke luxury furniture',
    },
  },
  {
    id: 'boutique-studios',
    name: 'DHA / Clifton Turnkey Studios',
    tier: 'Boutique Turnkey',
    locationContext: 'Bukhari Commercial & Nishat Commercial, DHA Karachi',
    positioning:
      'Independent interior design studios offering personalized space planning and subcontracted custom furniture manufacturing.',
    competitiveAdvantage:
      'Close founder led relationships, architectural moodboards, and neighborhood proximity to DHA and Clifton residential builds.',
    marketOpportunity:
      'Most boutique studios rely on fragmented third party workshops for metal, glass, and fibreglass, causing delays and inconsistent finishing.',
    counterStrategy:
      'Market B.Y.H World both directly to homeowners as single source execution AND to boutique studios as their premier four division fabrication partner.',
    digitalMaturity: {
      websiteCatalog: 'Portfolio & Instagram first',
      reelsAndVideo: 'Site walkthroughs & moodboards',
      localDiscovery: 'Referral & local Instagram reach',
      customFabrication: 'Often subcontracted by trade',
    },
  },
];

export const GROWTH_LAYERS: GrowthLayer[] = [
  {
    id: 'brand-architecture',
    number: '01',
    name: 'Brand Positioning & Architectural Identity System',
    shortTitle: 'Brand Positioning',
    category: 'creative',
    categoryLabel: 'Content & Creative',
    classification: 'Core Foundation · Narrative & Visual Authority',
    problemSolved:
      'Eliminates ambiguity around what B.Y.H World builds by unifying Wood, Metal, Fibreglass, and Glass under one luxury architectural proposition.',
    executionStrategy:
      'Codify B.Y.H World’s black and gold visual grammar into social templates, material specification sheets, trade lookbooks, and client proposal decks.',
    monthlyActivities: [
      'Maintain cohesive black, brushed gold, and travertine visual direction across all deliverables',
      'Produce division specific specification graphics for Wood, Metal, Fibreglass, and Glass',
      'Refine Instagram bio, Story Highlights architecture, and pinned portfolio posts',
    ],
    commercialContribution:
      'Elevates perceived project value so B.Y.H World competes on bespoke craftsmanship rather than price shopping.',
    measurementIndicators: [
      'Profile to enquiry conversion rate',
      'Consistent brand recall across B2C and architect decks',
    ],
    blueprintCoords: { x: 185, y: 105 },
    connectedTo: ['multi-division-production', 'digital-showroom'],
  },
  {
    id: 'multi-division-production',
    number: '02',
    name: 'Multi Division Content Production',
    shortTitle: 'Studio & Site Production',
    category: 'creative',
    categoryLabel: 'Content & Creative',
    classification: 'Production Engine · 4 Material Visual Proof',
    problemSolved:
      'Overcomes client hesitation around custom fabrication quality by visually proving joinery, welding, molding, and glazing standards.',
    executionStrategy:
      'Execute structured monthly shoot days capturing raw workshop fabrication, detail macro shots, and finished room installations in Karachi.',
    monthlyActivities: [
      'Capture 4K vertical Reels showcasing wood grain, brushed brass, fibreglass forms, and fluted glass',
      'Document before and after space transformations and installation timelapses',
      'Build a categorized visual library mapped to each of the four material divisions',
    ],
    commercialContribution:
      'Turns factory and site workmanship into high converting trust assets that shorten the consultation cycle.',
    measurementIndicators: [
      'Monthly production deliverables shipped per division',
      'Average Reel watch duration & saves per architectural post',
    ],
    blueprintCoords: { x: 500, y: 88 },
    connectedTo: ['social-editorial', 'paid-demand'],
  },
  {
    id: 'social-editorial',
    number: '03',
    name: 'Social Media & Reels Editorial Engine',
    shortTitle: 'Social Editorial',
    category: 'demand',
    categoryLabel: 'Demand & Awareness',
    classification: 'Organic Distribution · @byhworld',
    problemSolved:
      'Replaces sporadic posting with a disciplined publishing rhythm engineered for homeowners, renovators, and interior designers.',
    executionStrategy:
      'Run a balanced weekly calendar alternating finished room showcases, material education carousels, and workshop craftsmanship reels.',
    monthlyActivities: [
      'Publish curated Instagram Reels, architectural carousels, and Story sequences',
      'Manage structured DM responses with rapid transition to WhatsApp project scoping',
      'Distribute top performing video assets across Facebook and YouTube Shorts',
    ],
    commercialContribution:
      'Sustains top of mind awareness among Karachi property owners actively planning builds or renovations.',
    measurementIndicators: [
      'Qualified DM & WhatsApp enquiries initiated from organic content',
      'Profile saves, shares, and non follower Reel reach',
    ],
    blueprintCoords: { x: 805, y: 112 },
    connectedTo: ['paid-demand', 'conversion-funnel'],
  },
  {
    id: 'paid-demand',
    number: '04',
    name: 'Performance Marketing & Lead Generation',
    shortTitle: 'Paid Acquisition',
    category: 'demand',
    categoryLabel: 'Demand & Awareness',
    classification: 'Paid Media · Meta & Google Search',
    problemSolved:
      'Prevents B.Y.H World from relying solely on referrals by putting high craft interiors in front of active Karachi homeowners and commercial buyers.',
    executionStrategy:
      'Separate top of funnel video awareness from high intent lead forms and Google Search ads targeting DHA, Clifton, PECHS, and commercial build queries.',
    monthlyActivities: [
      'Manage segmented Meta Lead & WhatsApp campaigns by project type (Residential vs. Commercial)',
      'Run high intent Google Search ads (pending final keyword & ad budget approval)',
      'Continuously test room showcase creatives against material craft creatives',
    ],
    commercialContribution:
      'Generates predictable monthly consultation requests with transparent cost per qualified enquiry tracking.',
    measurementIndicators: [
      'Cost per qualified consultation enquiry',
      'Lead to site visit & showroom appointment rate',
    ],
    blueprintCoords: { x: 815, y: 235 },
    connectedTo: ['conversion-funnel', 'trade-partnerships'],
  },
  {
    id: 'digital-showroom',
    number: '05',
    name: 'Digital Showroom & Conversion Architecture',
    shortTitle: 'Digital Showroom',
    category: 'conversion',
    categoryLabel: 'Conversion & Retention',
    classification: 'Owned Infrastructure · byhworld.com',
    problemSolved:
      'Solves the current placeholder web gap by giving prospects a fast, architectural digital showroom to browse divisions and submit project scopes.',
    executionStrategy:
      'Design and launch dedicated landing architecture on byhworld.com featuring four division showcases, case study galleries, and an interactive consultation qualifier.',
    monthlyActivities: [
      'Structure four dedicated division pages (Wood, Metal, Fibreglass, Glass) with project specs',
      'Integrate instant WhatsApp handoff carrying preselected material & room context',
      'Optimize mobile speed, visual hierarchy, and consultation form conversion rates',
    ],
    commercialContribution:
      'Captures high ticket prospects who expect an established website before booking a consultation.',
    measurementIndicators: [
      'Website visitor to consultation submission rate',
      'Division page engagement depth',
    ],
    blueprintCoords: { x: 185, y: 265 },
    connectedTo: ['local-geo-seo', 'conversion-funnel'],
  },
  {
    id: 'local-geo-seo',
    number: '06',
    name: 'Local SEO, GEO & AI Search Visibility',
    shortTitle: 'SEO, GEO & Maps',
    category: 'discovery',
    categoryLabel: 'Trust & Discovery',
    classification: 'Search Infrastructure · Google & AI Answers',
    problemSolved:
      'Ensures B.Y.H World appears when homeowners or AI assistants search for bespoke furniture makers, metal and glass fabricators, or turnkey interiors in Karachi.',
    executionStrategy:
      'Establish verified Google Business Profile authority, Schema.org structured data on byhworld.com, and entity rich material capability pages.',
    monthlyActivities: [
      'Optimize Google Business Profile categories, project listings, and post handover review requests',
      'Implement structured Schema markup for local business, services, and material divisions',
      'Author search focused guides answering real Karachi buyer questions on custom fabrication',
    ],
    commercialContribution:
      'Builds compounding, organic inbound discovery that lowers long term reliance on paid advertising.',
    measurementIndicators: [
      'Google Business Profile direction, call, and website clicks',
      'Verified client review count & organic search impressions',
    ],
    blueprintCoords: { x: 390, y: 345 },
    connectedTo: ['digital-showroom', 'trade-partnerships'],
  },
  {
    id: 'trade-partnerships',
    number: '07',
    name: 'Architect, Designer & Trade Outreach',
    shortTitle: 'Trade & B2B Engine',
    category: 'discovery',
    categoryLabel: 'Trust & Discovery',
    classification: 'B2B Multiplier · Architects & Developers',
    problemSolved:
      'Unlocks recurring, multi room fabrication contracts by turning independent Karachi interior studios into consistent B.Y.H World trade partners.',
    executionStrategy:
      'Build a dedicated trade specification kit (physical and digital material swatches across all four divisions) backed by targeted LinkedIn & direct outreach.',
    monthlyActivities: [
      'Create downloadable B2B capability & material specification dossiers for architectural practices',
      'Coordinate private material sample box outreach to vetted DHA & Clifton design studios',
      'Feature collaborative architect designed builds across @byhworld digital channels',
    ],
    commercialContribution:
      'Creates repeatable commercial and luxury residential pipeline via industry specifiers.',
    measurementIndicators: [
      'Active architect and designer trade inquiries per quarter',
      'Repeat commission rate from B2B partners',
    ],
    blueprintCoords: { x: 675, y: 345 },
    connectedTo: ['conversion-funnel', 'local-geo-seo'],
  },
  {
    id: 'conversion-funnel',
    number: '08',
    name: 'Enquiry Qualification & Commercial Reporting',
    shortTitle: 'Conversion & Analytics',
    category: 'conversion',
    categoryLabel: 'Conversion & Retention',
    classification: 'Revenue Loop · CRM & Attribution',
    problemSolved:
      'Prevents warm Instagram, WhatsApp, and web leads from slipping through unfollowed gaps and connects marketing spend directly to booked consultations.',
    executionStrategy:
      'Deploy structured WhatsApp Business greeting flows, consultation intake tags (Division, Room Scope, Location), and monthly executive reporting.',
    monthlyActivities: [
      'Configure structured WhatsApp & DM qualification prompts before consultation handoff',
      'Track lead source attribution across Reels, Google Search, byhworld.com, and Trade referrals',
      'Deliver monthly commercial review linking creative performance to consultation pipeline',
    ],
    commercialContribution:
      'Gives B.Y.H World leadership clear visibility into which divisions, campaigns, and channels generate real revenue.',
    measurementIndicators: [
      'Response time to inbound enquiries',
      'Enquiry to consultation and consultation to proposal ratios',
    ],
    blueprintCoords: { x: 500, y: 215 },
    connectedTo: ['brand-architecture', 'paid-demand'],
  },
];

export const CONTENT_PILLARS = [
  {
    number: '01',
    title: 'Four Division Craft & Workshop Process',
    format: '4K Vertical Reels · Workshop Study',
    objective:
      'Show raw timber selection, precision brass welding, sculpted fibreglass molding, and architectural glass tempering so clients see why custom build quality commands its value.',
  },
  {
    number: '02',
    title: 'Empty Shell to Dream Space Transformations',
    format: 'Before & After Sequences · Walkthrough Video',
    objective:
      'Follow Karachi residential and commercial spaces from site measurement to final handover, highlighting spatial problem solving.',
  },
  {
    number: '03',
    title: 'Material Specification Guides for Homeowners',
    format: 'Educational Carousels · Web Guides',
    objective:
      'Demystify solid wood vs. engineered veneer, brushed brass vs. PVD steel, and fluted vs. smoked glass, positioning B.Y.H World as an authoritative advisor.',
  },
  {
    number: '04',
    title: 'Architect & Trade Collaborations',
    format: 'Collaborative Spotlights · Dossiers',
    objective:
      'Showcase complex architectural briefs executed for designers and developers, reinforcing B.Y.H World’s reliability as a four division fabrication partner.',
  },
  {
    number: '05',
    title: 'Post Handover Care & Client Advocacy',
    format: 'Client Testimonials · Google Review Loops',
    objective:
      'Turn completed villa and office installations into verified Google reviews, referral introductions, and second phase room commissions.',
  },
];

export const ROADMAP_PHASES = [
  {
    phase: 'Phase 01',
    window: 'Days 1 to 30',
    title: 'Audit Alignment & Digital Foundation',
    focus: 'Verify internal assets, transform byhworld.com into a multi division showcase, and lock visual standards.',
    deliverables: [
      'Onboarding audit of historical projects, workshop capacity, and @byhworld analytics',
      'Information architecture & UI design for byhworld.com (Wood, Metal, Fibreglass, Glass)',
      'Google Business Profile verification & WhatsApp qualification workflow',
      'First workshop & finished space production shoot in Karachi',
    ],
  },
  {
    phase: 'Phase 02',
    window: 'Days 31 to 60',
    title: 'Showroom Launch & Content Engine',
    focus: 'Publish the live digital showroom, launch consistent 4 material editorial Reels, and activate local discovery.',
    deliverables: [
      'byhworld.com launch with interactive project enquiry & Schema markup',
      'Weekly publishing cadence across @byhworld (workshop craft, spatial reveals, buyer guides)',
      'Launch initial segmented Meta lead campaigns targeting DHA, Clifton & prime Karachi zones',
      'Architect & interior designer B2B specification dossier preparation',
    ],
  },
  {
    phase: 'Phase 03',
    window: 'Days 61 to 90+',
    title: 'Demand Scaling & Trade Multiplication',
    focus: 'Scale winning ad creatives, activate Google Search capture, and establish recurring B2B architect partnerships.',
    deliverables: [
      'Creative optimization based on 60 day cost per qualified consultation attribution',
      'Google Search campaign activation for high intent bespoke interior & fabrication queries',
      'Targeted B2B outreach to Karachi interior design studios & boutique developers',
      'Quarterly executive growth review & next quarter division expansion plan',
    ],
  },
];

export const ADD_ON_OPTIONS: AddOnOption[] = [
  {
    id: 'showroom-web',
    name: 'Full Multi Division Website Build (byhworld.com)',
    cadence: 'One Time',
    pkrRange: [280000, 420000],
    summary: 'Custom React and editorial showroom with Wood, Metal, Fibreglass & Glass galleries, SEO Schema, and WhatsApp project scoping.',
  },
  {
    id: 'shoot-day',
    name: 'Additional Monthly On Site & Workshop Shoot Day',
    cadence: 'Monthly',
    pkrRange: [75000, 110000],
    summary: 'Dedicated cinema crew & production team for extra completed villa and commercial handovers across Karachi.',
  },
  {
    id: 'trade-kit',
    name: 'B2B Architect Dossier & Material Sample Kit Design',
    cadence: 'One Time',
    pkrRange: [95000, 145000],
    summary: 'Print ready luxury black and gold sample box packaging, specification cards, and digital trade deck.',
  },
];
