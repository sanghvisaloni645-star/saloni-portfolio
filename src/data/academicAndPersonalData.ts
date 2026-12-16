export interface MediaChannelRow {
  channel: string;
  roleInFunnel: string;
  format: string;
  allocationLabel: string;
  sharePercent: number;
}

export interface TimelinePhase {
  phase: string;
  window: string;
  focus: string;
}

export interface AcademicProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  academicLabel: string;
  courseContext: string;
  overview: string;
  palette: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    border: string;
  };
  sections: {
    heading: string;
    content: string;
  }[];
  highlights: string[];
  deliverableSlides: {
    id: string;
    title: string;
    slideType: string;
    description: string;
  }[];
  mediaTable?: MediaChannelRow[];
  timelinePhases?: TimelinePhase[];
  kpis?: string[];
  ga4Funnel?: {
    step: string;
    event: string;
    detail: string;
  }[];
  authenticityDisclaimer: string;
}

export const ACADEMIC_PROJECTS: AcademicProject[] = [
  {
    id: 'chupa-chups',
    number: '01',
    title: 'Chupa Chups – Edible Makeup Campaign',
    subtitle: 'Confectionery meets playful Gen Z beauty.',
    category: 'Brand Collaboration · Creative Campaign · Brand Strategy',
    academicLabel: 'Academic Project · Campaign Concept',
    courseContext: 'Bachelor’s in Digital Business · Nagindas Khandwala College × IIDE',
    overview:
      'A creative campaign concept connecting Chupa Chups with the beauty and makeup industry—exploring an unexpected crossover between nostalgic confectionery and playful Gen Z beauty.',
    palette: {
      bg: '#FFF5F7',
      surface: '#FFFFFF',
      text: '#3B1020',
      muted: '#7A3E53',
      accent: '#E11D48',
      border: '#FBCFE8',
    },
    sections: [
      {
        heading: 'Brand Introduction',
        content:
          'Chupa Chups is an iconic global lollipop brand recognised for bold flavours, joyful packaging, and vibrant pop-culture energy.',
      },
      {
        heading: 'Campaign Objective',
        content:
          'Spark cultural buzz among Gen Z beauty and lifestyle audiences by reimagining Chupa Chups flavours as playful, edible-inspired lip and cheek beauty moments.',
      },
      {
        heading: 'Target Audience',
        content:
          'Gen Z beauty enthusiasts, college-going trend explorers, and impulse-driven social shoppers who love nostalgic, share-worthy collaborations.',
      },
      {
        heading: 'Consumer Insight',
        content:
          'Young beauty buyers treat lip glosses and tints as everyday mood accessories—and flavour-led nostalgia makes beauty feel fun rather than intimidating.',
      },
      {
        heading: 'Campaign Concept & Collaboration Idea',
        content:
          'An unexpected candy-to-vanity crossover: lollipop-inspired high-shine lip glosses, strawberry-cream cheek tints, and swirl-patterned compacts inspired by Chupa Chups’ signature flavour world.',
      },
      {
        heading: 'Creative Direction & Social Media Ideas',
        content:
          'Saturated candy-pink and cherry-red editorial photography, ASMR unwrapping & gloss-swatch reels, creator "Pick Your Flavour Shade" polls, and pop-up vending-machine sampling concepts.',
      },
    ],
    highlights: [
      'Researched Gen Z beauty-collab trends and sensory packaging hooks',
      'Built playful creative direction rooted in Chupa Chups’ iconic colour palette',
      'Outlined social-first launch reels, swatch carousels, and creator seeding ideas',
    ],
    deliverableSlides: [
      {
        id: 'cc-1',
        title: 'Campaign Concept & Positioning Board',
        slideType: 'Presentation Slide Placeholder',
        description: 'Candy-meets-beauty crossover narrative, brand identity pairing, and hero campaign line.',
      },
      {
        id: 'cc-2',
        title: 'Social Media Rollout & Gloss Swatch Concepts',
        slideType: 'Creative Mockup Placeholder',
        description: 'Instagram swatch carousels, creator unboxing hooks, and colourful Chupa Chups visual frames.',
      },
    ],
    authenticityDisclaimer:
      'Academic Project created for coursework at Nagindas Khandwala College × IIDE. Not an official commissioned campaign by Chupa Chups; insert original classroom presentation screenshots into the slide slots above.',
  },
  {
    id: 'jameson-connects',
    number: '02',
    title: 'Jameson Connects',
    subtitle: 'Craft, connection, and curated cultural experiences.',
    category: 'Brand Experience · Event Marketing · Brand Communication',
    academicLabel: 'Academic Project · Student Assignment',
    courseContext: 'Bachelor’s in Digital Business · Nagindas Khandwala College × IIDE',
    overview:
      'An academic brand experience and communication study centred on Jameson Connects—examining how community-led cultural gatherings bring brand personality to life.',
    palette: {
      bg: '#F4F7F4',
      surface: '#FFFFFF',
      text: '#132A22',
      muted: '#456157',
      accent: '#1B4332',
      border: '#D1DDD6',
    },
    sections: [
      {
        heading: 'Brand Overview',
        content:
          'Jameson Irish Whiskey pairs heritage craft with an approachable, social spirit—championing music, conversation, and shared cultural spaces through Jameson Connects.',
      },
      {
        heading: 'Project Brief & Objective',
        content:
          'Analyse and structure a cohesive brand experience and communication approach for Jameson Connects that strengthens community affinity while respecting category communication norms.',
      },
      {
        heading: 'Target Audience',
        content:
          'Urban legal-drinking-age young adults drawn to live music, independent art, casual social evenings, and authentic lifestyle communities.',
      },
      {
        heading: 'Brand Experience & Activation Concept',
        content:
          'Positioned around warm, unpretentious gathering spaces—blending music, craft storytelling, and social touchpoints outlined in the original academic assignment.',
      },
      {
        heading: 'Communication Approach',
        content:
          'Tone balancing understated heritage with contemporary warmth: inviting copy, emerald-and-amber visual cues, and community-first event storytelling.',
      },
      {
        heading: 'Creative Execution',
        content:
          'Designed cohesive event communication touchpoints and presentation frames reflecting Jameson’s signature emerald green, warm cream, and copper-gold accents.',
      },
    ],
    highlights: [
      'Studied experiential marketing principles and brand-world consistency',
      'Aligned communication tone strictly with original assignment scope',
      'Structured presentation visuals in an understated emerald and warm-ivory palette',
    ],
    deliverableSlides: [
      {
        id: 'jc-1',
        title: 'Brand Experience & Audience Brief Slide',
        slideType: 'Presentation Slide Placeholder',
        description: 'Original assignment slides covering Jameson Connects brand ethos and audience framing.',
      },
      {
        id: 'jc-2',
        title: 'Communication & Activation Visual Deck',
        slideType: 'Presentation Slide Placeholder',
        description: 'Visual identity and communication touchpoints from the classroom submission.',
      },
    ],
    authenticityDisclaimer:
      'Academic Project completed at Nagindas Khandwala College × IIDE. No external campaign activities outside the original assignment have been invented.',
  },
  {
    id: 'mercedes-maybach',
    number: '03',
    title: 'Mercedes-Maybach',
    subtitle: 'Quiet opulence, craftsmanship, and ultra-luxury positioning.',
    category: 'Luxury Branding · Brand Strategy · Marketing',
    academicLabel: 'Academic Project · Luxury Brand Study',
    courseContext: 'Bachelor’s in Digital Business · Nagindas Khandwala College × IIDE',
    overview:
      'An academic luxury brand strategy project analysing Mercedes-Maybach’s positioning, ultra-high-net-worth audience mindset, and refined communication language.',
    palette: {
      bg: '#121214',
      surface: '#1A1A1E',
      text: '#F5F2EC',
      muted: '#B5AEA3',
      accent: '#C8A97E',
      border: '#2E2D32',
    },
    sections: [
      {
        heading: 'Brand Introduction',
        content:
          'Mercedes-Maybach represents the pinnacle of automotive luxury within the Mercedes-Benz portfolio—defined by bespoke craftsmanship, serene rear-cabin comfort, and understated prestige.',
      },
      {
        heading: 'Project Objective',
        content:
          'Examine how ultra-luxury automotive brands communicate exclusivity without loud mass-market persuasion, and translate those principles into a structured marketing strategy.',
      },
      {
        heading: 'Luxury Brand Positioning',
        content:
          'Positioned above conventional luxury sedans: less about raw speed and more about sanctuary, heritage provenance, bespoke personalisation, and quiet authority.',
      },
      {
        heading: 'Target Audience & Consumer Insights',
        content:
          'Ultra-high-net-worth individuals, founders, and connoisseurs who value discretion, tactile mastery, and personalised concierge experiences over overt status signalling.',
      },
      {
        heading: 'Marketing & Communication Strategy',
        content:
          'Low-volume, high-intimacy storytelling: private salon previews, editorial print & digital craftsmanship films, and restraint-led typography.',
      },
      {
        heading: 'Creative Concepts',
        content:
          'Dark obsidian visual canvases paired with warm champagne-gold typography—spotlighting stitchwork, cabin silence, and bespoke detailing.',
      },
    ],
    highlights: [
      'Analysed luxury brand codes: restraint, heritage, and bespoke personalisation',
      'Contrasted mass-premium messaging against ultra-luxury positioning',
      'Developed dark-toned editorial deliverables anchored in automotive elegance',
    ],
    deliverableSlides: [
      {
        id: 'mm-1',
        title: 'Luxury Positioning & Audience Dossier',
        slideType: 'Presentation Slide Placeholder',
        description: 'Academic strategy deck detailing Mercedes-Maybach heritage and positioning pillars.',
      },
      {
        id: 'mm-2',
        title: 'Creative Concept & Editorial Visuals',
        slideType: 'Deliverable Placeholder',
        description: 'Luxury communication boards and campaign concept layouts from coursework.',
      },
    ],
    authenticityDisclaimer:
      'Academic Project created for luxury branding coursework. All strategy insights reflect student research; replace slide slots with original PDF/slide captures.',
  },
  {
    id: 'nykaa-pink-sale',
    number: '04',
    title: 'Nykaa Pink Sale – Media Planning',
    subtitle: 'Full-funnel beauty media strategy, channel mix & scheduling.',
    category: 'Media Planning · Digital Marketing · Beauty Industry',
    academicLabel: 'Academic Project · Media Plan',
    courseContext: 'Bachelor’s in Digital Business · Nagindas Khandwala College × IIDE',
    overview:
      'An academic media planning project built around Nykaa’s flagship Pink Sale—organising audience touchpoints, digital channels, budget framework, scheduling phases, and KPIs.',
    palette: {
      bg: '#FFF0F6',
      surface: '#FFFFFF',
      text: '#2B1620',
      muted: '#7A475E',
      accent: '#E80071',
      border: '#F9C6DE',
    },
    sections: [
      {
        heading: 'Brand & Campaign Overview',
        content:
          'Nykaa’s Pink Sale is one of India’s marquee beauty shopping events—demanding coordinated high-reach awareness followed by sharp conversion urgency across beauty categories.',
      },
      {
        heading: 'Campaign Objective & Target Audience',
        content:
          'Drive high-intent beauty discovery and sale participation among skincare, makeup, and fragrance shoppers aged 18–35 across Tier 1 and Tier 2 urban markets.',
      },
      {
        heading: 'Media Strategy',
        content:
          'Structured as a sequenced full-funnel plan: pre-sale wishlist building, creator-led haul momentum at launch, and retargeting urgency during peak sale windows.',
      },
    ],
    highlights: [
      'Mapped digital channel roles across awareness, consideration, and conversion',
      'Structured campaign flighting from teaser build-up through final-hours urgency',
      'Defined channel-specific KPIs without fabricating unverified performance numbers',
    ],
    mediaTable: [
      {
        channel: 'Meta (Instagram & Facebook)',
        roleInFunnel: 'Discovery & Dynamic Retargeting',
        format: 'Reels, Carousel Catalogues, Stories',
        allocationLabel: 'Primary Social Share (Insert Exact %)',
        sharePercent: 35,
      },
      {
        channel: 'YouTube & Influencer Creators',
        roleInFunnel: 'Consideration & Wishlist Building',
        format: 'Pre-roll Shorts & Beauty Haul Collabs',
        allocationLabel: 'Creator & Video Share (Insert Exact %)',
        sharePercent: 30,
      },
      {
        channel: 'Google Search & Shopping',
        roleInFunnel: 'High-Intent Capture',
        format: 'Branded & Category Search Ads',
        allocationLabel: 'Performance Capture (Insert Exact %)',
        sharePercent: 25,
      },
      {
        channel: 'Programmatic / Display & App Push',
        roleInFunnel: 'Frequency & Cart Recovery',
        format: 'Sale Banners & Time-Sensitive Alerts',
        allocationLabel: 'Reminder Layer (Insert Exact %)',
        sharePercent: 10,
      },
    ],
    timelinePhases: [
      {
        phase: 'Phase 01 · Teaser',
        window: 'Pre-Sale Window',
        focus: 'Pink Sale reveal, early-access alerts & wishlist building',
      },
      {
        phase: 'Phase 02 · Launch',
        window: 'Opening Days',
        focus: 'High-reach video, creator hauls & hero brand spotlights',
      },
      {
        phase: 'Phase 03 · Peak & Final Hours',
        window: 'Closing Window',
        focus: 'Dynamic retargeting, search capture & urgency messaging',
      },
    ],
    kpis: [
      'Reach & Video Views (Awareness)',
      'CTR & Wishlist / Landing Page Views (Consideration)',
      'ROAS, Conversion Rate & Cost Per Purchase (Conversion)',
    ],
    deliverableSlides: [
      {
        id: 'ny-1',
        title: 'Media Plan Budget & Channel Sheet',
        slideType: 'Presentation Screenshot Placeholder',
        description: 'Attach original academic spreadsheet/slide detailing exact planned spends and impressions.',
      },
      {
        id: 'ny-2',
        title: 'Campaign Flighting & Creative Mix Deck',
        slideType: 'Presentation Screenshot Placeholder',
        description: 'Original Nykaa Pink Sale media scheduling slides from classroom submission.',
      },
    ],
    authenticityDisclaimer:
      'Academic Project: Channel share bars illustrate the strategic funnel structure from the media plan; insert your exact classroom budget figures into the table/slide slots without invented live results.',
  },
  {
    id: 'icici-premium-card',
    number: '05',
    title: 'ICICI Premium Card – Media Plan',
    subtitle: 'Targeting affluent metro professionals aged 24–45.',
    category: 'Media Planning · Financial Services · Advertising Strategy',
    academicLabel: 'Academic Project · Media Plan',
    courseContext: 'Bachelor’s in Digital Business · Nagindas Khandwala College × IIDE',
    overview:
      'An academic media planning assignment built to promote an ICICI premium credit card to affluent urban professionals aged 24–45 across Indian metropolitan cities.',
    palette: {
      bg: '#F4F6FA',
      surface: '#FFFFFF',
      text: '#0B2342',
      muted: '#4B5E78',
      accent: '#B02A30',
      border: '#D6DFEC',
    },
    sections: [
      {
        heading: 'Brand & Product Overview',
        content:
          'ICICI Bank’s premium card tier focuses on lifestyle privileges—airport lounge access, travel rewards, fine dining benefits, and elevated wealth-tier servicing.',
      },
      {
        heading: 'Campaign Objective',
        content:
          'Build qualified awareness and drive digital card-application enquiries among eligible high-income professionals in metro hubs.',
      },
      {
        heading: 'Target Audience Segmentation & Profile',
        content:
          'Affluent salaried executives, business owners, and frequent travellers aged 24–45 in Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, and Chennai.',
      },
      {
        heading: 'Campaign Strategy',
        content:
          'Blend credibility-led financial environments (LinkedIn, business portals, high-intent Search) with lifestyle-privilege placements around travel and dining.',
      },
    ],
    highlights: [
      'Segmented metro audience profiles by income, travel frequency, and lifestyle habits',
      'Selected trust-heavy B2B/financial and premium lifestyle media channels',
      'Aligned KPIs to qualified lead generation rather than vanity impressions',
    ],
    mediaTable: [
      {
        channel: 'LinkedIn & Business Media',
        roleInFunnel: 'Affluent Professional Targeting',
        format: 'Lead Gen Forms & Sponsored Content',
        allocationLabel: 'Professional Precision (Insert Exact %)',
        sharePercent: 35,
      },
      {
        channel: 'Google Search & Display',
        roleInFunnel: 'Active Card Comparison Capture',
        format: 'High-Intent Search & Finance Placements',
        allocationLabel: 'Intent Capture (Insert Exact %)',
        sharePercent: 30,
      },
      {
        channel: 'Meta (Premium Lifestyle Segments)',
        roleInFunnel: 'Travel & Dining Benefit Storytelling',
        format: 'Static & Carousel Benefit Highlights',
        allocationLabel: 'Lifestyle Reach (Insert Exact %)',
        sharePercent: 20,
      },
      {
        channel: 'OTT / Airport & Metro Touchpoints',
        roleInFunnel: 'High-Stature Brand Recall',
        format: 'Connected TV / Travel Context Placements',
        allocationLabel: 'Prestige Layer (Insert Exact %)',
        sharePercent: 15,
      },
    ],
    kpis: [
      'Qualified Lead Volume & Cost Per Lead (CPL)',
      'Application Start-to-Completion Rate',
      'CTR & Viewability across Financial / Metro Segments',
    ],
    deliverableSlides: [
      {
        id: 'ic-1',
        title: 'Audience Persona & Metro Segmentation Slide',
        slideType: 'Deliverable Placeholder',
        description: 'Academic audience profiling for affluent 24–45 metro cohorts.',
      },
      {
        id: 'ic-2',
        title: 'ICICI Media Mix & Budget Allocation Deck',
        slideType: 'Deliverable Placeholder',
        description: 'Classroom media planning charts and KPI matrix.',
      },
    ],
    authenticityDisclaimer:
      'Academic Project created for coursework. Channel shares represent planning structure; no real ICICI campaign spend or conversion figures are fabricated.',
  },
  {
    id: 'ga4-voice-shopping',
    number: '06',
    title: 'GA4 – Voice Shopping Assistant',
    subtitle: 'Mapping voice-commerce user journeys & GA4 conversion tracking.',
    category: 'Marketing Analytics · Consumer Behaviour · E-commerce',
    academicLabel: 'Academic Project · Analytics & UX Research',
    courseContext: 'Bachelor’s in Digital Business · Nagindas Khandwala College × IIDE',
    overview:
      'An academic analytics and consumer-behaviour project exploring voice-based shopping assistants—mapping user interactions, friction points, and Google Analytics 4 conversion tracking.',
    palette: {
      bg: '#F1F5F9',
      surface: '#FFFFFF',
      text: '#0F172A',
      muted: '#475569',
      accent: '#0284C7',
      border: '#CBD5E1',
    },
    sections: [
      {
        heading: 'Project Introduction & Voice Shopping Concept',
        content:
          'Investigated how conversational voice search and voice-assisted product discovery simplify hands-free e-commerce browsing compared to manual filter navigation.',
      },
      {
        heading: 'Consumer Behaviour & Customer Journey',
        content:
          'Mapped the conversational journey from natural-language intent ("find hydrating lip balm under 500") through voice-confirmed product shortlisting and cart handoff.',
      },
      {
        heading: 'User Interaction & Conversion Measurement',
        content:
          'Identified where users trust voice prompts (quick discovery, re-ordering) vs. where visual confirmation is still essential (pricing, reviews, checkout).',
      },
    ],
    highlights: [
      'Designed voice-assistant interaction flow from spoken query to checkout handoff',
      'Mapped GA4 custom & e-commerce events to measure drop-offs across voice steps',
      'Analysed consumer trust triggers between voice convenience and visual verification',
    ],
    ga4Funnel: [
      {
        step: '01. Voice Query Triggered',
        event: 'voice_search_initiated',
        detail: 'Captures natural-language intent, category keyword, and session start.',
      },
      {
        step: '02. Product Shortlist Viewed',
        event: 'view_item_list / view_item',
        detail: 'Measures whether voice results match user intent without manual re-search.',
      },
      {
        step: '03. Voice-Assisted Cart Action',
        event: 'add_to_cart',
        detail: 'Tracks direct add-to-cart rate from voice-recommended items.',
      },
      {
        step: '04. Visual Verification & Purchase',
        event: 'begin_checkout -> purchase',
        detail: 'Monitors checkout completion and drop-off between voice handoff and payment.',
      },
    ],
    kpis: [
      'Voice Search Engagement Rate & Engaged Sessions',
      'Voice-to-Cart Conversion Rate (add_to_cart / voice_search)',
      'Checkout Completion & Funnel Drop-off Steps in GA4',
    ],
    deliverableSlides: [
      {
        id: 'ga-1',
        title: 'Voice Assistant UX & Customer Journey Map',
        slideType: 'Research Screenshot Placeholder',
        description: 'Attach original academic prototype mockups and voice-interaction flowcharts.',
      },
      {
        id: 'ga-2',
        title: 'GA4 Event Schema & Analytics Report',
        slideType: 'Analytics Screenshot Placeholder',
        description: 'Attach original GA4 exploration funnel or coursework measurement tables.',
      },
    ],
    authenticityDisclaimer:
      'Academic Project: GA4 event schema reflects the analytical framework studied in coursework; no synthetic live store metrics are invented.',
  },
];

export interface ScrapbookPhoto {
  id: string;
  imageUrl: string;
  caption: string;
  handwrittenNote: string;
  tag: string;
  tilt: string;
  size: 'tall' | 'wide' | 'square';
}

export const LITTLE_THINGS_DATA = {
  title: 'THE LITTLE THINGS I LOVE',
  subtitle: 'A little collection of things that make me, me.',
  vibe: 'A little girly, a little creative, always curious and forever collecting little things that inspire me.',
  obsessions: [
    'Lip gloss',
    'Black Rose.',
    'Buttermilk (chaas).',
    'Pretty packaging and aesthetically pleasing products.',
    'Cute accessories and little details.',
  ],
  makesMeHappy: [
    'Discovering new cafés and food places.',
    'Chocolate and sweet treats.',
    'Dressing up and putting together outfits.',
    'Clicking pictures and collecting memories.',
    'Exploring Pinterest for inspiration.',
    'Finding interesting brands and advertisements.',
  ],
  creativeSide: [
    'Beauty and makeup campaigns.',
    'Fashion and lifestyle brands.',
    'Interesting advertising campaigns.',
    'Aesthetic Instagram feeds.',
    'Creative packaging.',
    'Brand storytelling.',
    'Collecting ideas and inspiration.',
  ],
  scrapbookPhotos: [
    {
      id: 'lt-gloss',
      imageUrl: '/src/assets/images/pinterest_lip_gloss_1797409072779.jpg',
      caption: 'never enough lip gloss',
      handwrittenNote: 'always in my bag',
      tag: 'Lip Gloss',
      tilt: '-rotate-2',
      size: 'square',
    },
    {
      id: 'lt-rose',
      imageUrl: '/src/assets/images/pinterest_black_rose_1797409073595.jpg',
      caption: 'a little obsessed ♡',
      handwrittenNote: 'moody & timeless',
      tag: 'Black Rose',
      tilt: 'rotate-1',
      size: 'tall',
    },
    {
      id: 'lt-chaas',
      imageUrl: '/src/assets/images/pinterest_chaas_glass_1797409072092.jpg',
      caption: 'the little things!',
      handwrittenNote: 'chilled chaas forever',
      tag: 'Buttermilk (Chaas)',
      tilt: '-rotate-1',
      size: 'tall',
    },
    {
      id: 'lt-packaging',
      imageUrl: '/src/assets/images/pinterest_pretty_packaging_1797409074028.jpg',
      caption: 'current favourites',
      handwrittenNote: 'pretty packaging & ribbons',
      tag: 'Aesthetic Packaging',
      tilt: 'rotate-2',
      size: 'wide',
    },
    {
      id: 'lt-cafe',
      imageUrl: '/src/assets/images/pinterest_cafe_chocolate_1797409073715.jpg',
      caption: 'my kind of happiness',
      handwrittenNote: 'cafés, chocolate & ideas',
      tag: 'Cafés & Sweet Treats',
      tilt: '-rotate-1',
      size: 'wide',
    },
  ] as ScrapbookPhoto[],
};
