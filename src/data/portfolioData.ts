export type ProjectFilterGroup = 'all' | 'client' | 'performance';

export interface CreativeSampleBoard {
  id: string;
  title: string;
  format: string;
  caption: string;
  themeBg: string;
  themeText: string;
  themeAccent: string;
  headline: string;
  subcopy: string;
  deliverableTag: string;
  visualType:
    | 'fitness-factory-promo'
    | 'fitness-factory-zumba'
    | 'dhruv-carousel'
    | 'dhruv-reel'
    | 'acerush-paddle'
    | 'acerush-tournament'
    | 'trutalent-campaign'
    | 'greatbond-eyecare'
    | 'greatbond-mall'
    | 'neutrendz-seo'
    | 'meta-ads-funnel'
    | 'concept-nykaa'
    | 'concept-wholetruth'
    | 'concept-boat';
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  category: string;
  workType: 'Client & Agency Work' | 'Internship Experience' | 'Freelance Work';
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  organisation: string;
  summary: string;
  brandPalette: string[];
  tagline?: string;
  focusAreas: string[];
  brandIntro: string;
  objective: string;
  targetAudience: string;
  challenge: string;
  creativeStrategy: string;
  roleAndContribution: string[];
  executionHighlights: string[];
  keyLearnings: string[];
  samples: CreativeSampleBoard[];
  authenticityNote: string;
}

export interface ExperienceItem {
  id: string;
  organisation: string;
  designation: string;
  context: string;
  summary: string;
  brands?: {
    name: string;
    focus: string;
    points: string[];
  }[];
  responsibilities: string[];
  tools?: string[];
}

export const PROFILE = {
  name: 'Saloni Sanghvi',
  firstName: 'Saloni',
  email: 'sanghvisaloni645@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/saloni-sanghvi-794b62309',
  instagramUrl: 'https://www.instagram.com/_salonisanghvi_/',
  photoUrl: '/assets/aistudio/salu_portfolio_87fd13d0.jpeg',
  tagline: 'Creative Thinking. Strategic Execution.',
  identity: 'Aspiring Digital Marketer · Brand Strategist · Creative Professional',
  brandStatement:
    'An aspiring digital marketing professional passionate about understanding brands, exploring consumer behaviour and turning creative ideas into meaningful marketing experiences.',
  heroHeadline: "HI, I'M SALONI.",
  heroStatement: 'Part creative mind, part marketing enthusiast, always curious.',
  heroSupport: 'Exploring brands, building ideas and creating things that connect.',
  handwrittenNote: 'A little creativity goes a long way.',
};

export const ABOUT_CONTENT = {
  heading: 'A Little Bit About Me ♡',
  paragraphs: [
    "Hey, I'm Saloni! A digital business student, creative thinker and someone who is always curious about how brands work, communicate and connect with people.",
    'I love exploring the world of marketing, from coming up with content ideas and understanding consumer behaviour to developing creative campaigns and building brand identities.',
    "I'm particularly interested in the beauty, fashion, lifestyle and food industries, and I enjoy observing how brands turn everyday products into experiences people connect with.",
    'My professional journey has given me opportunities to explore social media management, content creation, SEO, advertising and brand campaigns.',
    "I'm especially interested in the intersection of creativity and strategy, where ideas meet execution.",
    "Outside the professional side, I'm someone who enjoys aesthetics, discovering new trends, creating things and finding inspiration in everyday experiences.",
    'I believe creativity is everywhere — sometimes it’s in a campaign idea, sometimes in a beautifully designed post, and sometimes in the smallest details.',
  ],
  whatILove: [
    {
      title: 'Beauty, makeup & skincare brands',
      note: 'Observing product storytelling, texture-led visuals, and community-first launches.',
    },
    {
      title: 'Fashion & lifestyle aesthetics',
      note: 'Curating cohesive visual languages, editorial framing, and timeless silhouettes.',
    },
    {
      title: 'Creative campaigns & brand storytelling',
      note: 'Turning everyday consumer insights into memorable brand conversations.',
    },
    {
      title: 'Social media trends & content creation',
      note: 'Spotting cultural shifts early and translating them into native formats.',
    },
    {
      title: 'Food, cafés & discovering new places',
      note: 'Exploring experiential dining, menu design, and aesthetic neighbourhood spaces.',
    },
    {
      title: 'Photography, design & visual inspiration',
      note: 'Collecting moodboards, framing candid light, and noticing the smallest details.',
    },
  ],
  scrapbookTraits: [
    {
      title: 'Creative at heart',
      detail: 'Always sketching campaign hooks, visual angles, and story arcs.',
      tilt: '-rotate-1',
    },
    {
      title: 'Always collecting inspiration',
      detail: 'Screenshots, typography pairings, packaging details, and cultural moments.',
      tilt: 'rotate-1',
    },
    {
      title: 'A little obsessed with aesthetics',
      detail: 'Caring deeply about colour balance, spacing, and visual mood.',
      tilt: '-rotate-1',
    },
    {
      title: 'Curious about brands & people',
      detail: 'Asking why audiences pause, save, share, and trust a brand.',
      tilt: 'rotate-1',
    },
    {
      title: 'Loves turning ideas into visuals',
      detail: 'Bridging strategic briefs with carousels, reels, and creative layouts.',
      tilt: '-rotate-1',
    },
    {
      title: 'Always learning something new',
      detail: 'From SEO audits and Meta Ads to emerging digital storytelling formats.',
      tilt: 'rotate-1',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'keynextdoor',
    organisation: 'Keynextdoor',
    designation: 'Social Media Manager',
    context: 'Multi-Brand Agency Management',
    summary:
      'Managed end-to-end social presence and content calendars across distinct fitness and sports brands, adapting tone and visual systems for each audience.',
    brands: [
      {
        name: 'Fitness Factory',
        focus: 'Fitness & Gym Brand',
        points: [
          'Membership promotional campaigns',
          'Gym-related daily and community content',
          'Zumba promotional creatives',
          'Trainer-focused storytelling posts',
          'Relatable fitness carousels and reels',
        ],
      },
      {
        name: 'Dhruv Thakkar',
        focus: 'Fitness Creator & Personal Brand',
        points: [
          'Educational fitness carousels',
          'Relatable fitness content and memes',
          'Engaging community posts',
          'Short-form video content',
        ],
      },
      {
        name: 'Acerush',
        focus: 'Sports Equipment Brand (Pickleball & Padel)',
        points: [
          'Pickleball and padel product communication',
          'Sports product creatives',
          'Tournament sponsorship communication',
          'Promotional campaigns and brand awareness content',
        ],
      },
    ],
    responsibilities: [
      'Content planning and ideation',
      'Social media management',
      'Static and carousel creative development',
      'Reel editing',
      'Shoot coordination',
      'Brand communication',
      'Trend research',
    ],
  },
  {
    id: 'great-bond-media',
    organisation: 'Great Bond Media',
    designation: 'Content Writer',
    context: 'Healthcare & Lifestyle Communication',
    summary:
      'Developed audience-specific social copy, awareness concepts, and on-set shoot ideas for eye-care hospitals and retail shopping malls.',
    responsibilities: [
      'Created content for eye-care hospitals and shopping malls',
      'Developed social media content ideas',
      'Participated in shoots',
      'Worked on healthcare and lifestyle-related communication',
      'Developed tailored content for different target audiences',
    ],
  },
  {
    id: 'tru-talent',
    organisation: 'Tru Talent Management',
    designation: 'Campaign Experience',
    context: 'Hunky Dory & Google Gemini',
    summary:
      'Gained hands-on campaign exposure working on brand communication and creative deliverables involving Hunky Dory and Google Gemini.',
    responsibilities: [
      'Campaign references and creative asset alignment',
      'Creative and campaign-related contributions',
      'Brand communication exposure across talent-led campaigns',
      'Coordinating campaign deliverables with brand guidelines',
    ],
  },
  {
    id: 'neutrendz',
    organisation: 'NEUTRENDZ',
    designation: 'SEO Intern',
    context: 'Organic Search & Website Visibility',
    summary:
      'Built practical search engine optimisation foundations through structured keyword research, competitor benchmarking, and on-page website audits.',
    responsibilities: [
      'Keyword research and search intent mapping',
      'Competitor analysis',
      'On-page SEO optimisation',
      'Technical and content SEO audits',
      'Website visibility research and organic search fundamentals',
    ],
    tools: ['SEMrush', 'Ahrefs', 'Google Analytics'],
  },
  {
    id: 'freelance-meta',
    organisation: 'Freelance Experience',
    designation: 'Meta Ads Specialist',
    context: 'Paid Social Advertising',
    summary:
      'Planned and structured Meta advertising campaigns from objective selection and audience segmentation through to ad creative development.',
    responsibilities: [
      'Paid social advertising strategy',
      'Campaign objective selection',
      'Audience targeting and segmentation',
      'Ad creative development and messaging',
      'Campaign setup and performance review',
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'fitness-factory',
    number: '01',
    title: 'Fitness Factory',
    category: 'Fitness Marketing · Social Media Management',
    workType: 'Client & Agency Work',
    filterGroup: 'client',
    organisation: 'Keynextdoor',
    summary:
      'High-energy social media management, membership promos, Zumba creatives, trainer features, and relatable gym carousels.',
    brandPalette: ['#DC2626', '#111111', '#FFFFFF'],
    focusAreas: [
      'Membership promotional campaigns',
      'Gym-related content',
      'Zumba promotional creatives',
      'Trainer-focused content',
      'Relatable fitness carousels',
      'Reels & community engagement',
    ],
    brandIntro:
      'Fitness Factory is a dynamic gym and fitness destination focused on building an approachable yet high-energy workout community across strength training, group fitness, and Zumba.',
    objective:
      'Drive consistent brand visibility, spotlight in-house trainers and group classes like Zumba, and support membership enquiries through engaging Instagram creatives and reels.',
    targetAudience:
      'Young professionals, college students, and local fitness enthusiasts looking for structured workouts, community energy, and motivating coaching.',
    challenge:
      'Standing out in a crowded local fitness feed where generic stock gym graphics fail to capture real gym energy or drive membership conversations.',
    creativeStrategy:
      'Anchored the feed in Fitness Factory’s bold red, black, and white visual identity—balancing high-urgency membership promos with relatable gym-culture carousels, trainer spotlights, and upbeat Zumba visuals.',
    roleAndContribution: [
      'Planned monthly content calendars and campaign angles',
      'Developed static posts, membership creatives, and relatable fitness carousels',
      'Edited short-form gym reels and coordinated on-floor shoots',
      'Maintained consistent brand voice and visual contrast',
    ],
    executionHighlights: [
      'High-contrast Red / Black / White promotional posts for seasonal membership offers',
      'Dedicated Zumba class creatives highlighting energy and community rhythm',
      'Trainer-led tips and relatable workout humour carousels built for saves and shares',
    ],
    keyLearnings: [
      'Relatable humour and trainer faces consistently build stronger organic connection than purely sales-led posts.',
      'Strict brand colour discipline makes a local gym feed instantly recognisable while scrolling.',
    ],
    authenticityNote:
      'Creative direction boards below represent campaign formats executed for Fitness Factory (red, black & white brand system); raw client files can be paired directly.',
    samples: [
      {
        id: 'ff-1',
        title: 'Membership Promotional Post',
        format: 'Static Creative · 4:5 Feed',
        caption: 'High-contrast red, black & white membership offer layout designed for instant scroll-stop.',
        themeBg: '#111111',
        themeText: '#FFFFFF',
        themeAccent: '#DC2626',
        headline: 'TRAIN HARDER. START TODAY.',
        subcopy: 'Annual & Quarterly Membership Offers · Strength · Cardio · Group Classes',
        deliverableTag: 'Membership Campaign',
        visualType: 'fitness-factory-promo',
      },
      {
        id: 'ff-2',
        title: 'Zumba & Trainer Spotlight',
        format: 'Reel Cover & Carousel Frame',
        caption: 'Rhythm-first Zumba promo & coach spotlight built to humanise the gym floor.',
        themeBg: '#DC2626',
        themeText: '#FFFFFF',
        themeAccent: '#111111',
        headline: 'MOVE TO THE BEAT — ZUMBA NIGHTS',
        subcopy: 'High energy · All fitness levels · Led by certified trainers',
        deliverableTag: 'Zumba & Community',
        visualType: 'fitness-factory-zumba',
      },
    ],
  },
  {
    id: 'dhruv-thakkar',
    number: '02',
    title: 'Dhruv Thakkar',
    category: 'Personal Branding · Fitness Content',
    workType: 'Client & Agency Work',
    filterGroup: 'client',
    organisation: 'Keynextdoor',
    summary:
      'Educational fitness carousels, relatable fitness memes, short-form video hooks, and personal brand communication.',
    brandPalette: ['#1E1B18', '#E5DED6', '#9E4747'],
    focusAreas: [
      'Fitness educational carousels',
      'Relatable fitness content',
      'Memes & engaging posts',
      'Short-form video content',
      'Personal brand communication',
    ],
    brandIntro:
      'Dhruv Thakkar is a fitness creator building a credible, relatable personal brand around practical training habits, nutrition clarity, and everyday gym realities.',
    objective:
      'Grow personal brand authority and audience retention by making evidence-based fitness education easy to digest, save, and share.',
    targetAudience:
      'Everyday gym-goers, beginners seeking honest workout guidance, and fitness followers who enjoy creator-led humour alongside actionable education.',
    challenge:
      'Fitness social media is saturated with intimidating or overly technical advice. The voice needed to feel trustworthy, approachable, and genuinely human.',
    creativeStrategy:
      'Paired crisp educational carousel breakdowns (saveable frameworks) with relatable fitness memes and fast-paced short-form reels—keeping Dhruv’s personal voice front and centre.',
    roleAndContribution: [
      'Ideated educational carousel topics and swipe-worthy slide copy',
      'Scripted and structured relatable fitness memes and community posts',
      'Edited short-form video reels and designed clean reel covers',
      'Shaped consistent personal brand messaging',
    ],
    executionHighlights: [
      'Multi-slide educational carousels simplifying complex training & nutrition myths',
      'Relatable gym-life memes encouraging organic comments and tag-a-friend shares',
      'Short-form reels with punchy 2-second visual hooks',
    ],
    keyLearnings: [
      'Personal branding thrives when education feels conversational—pairing one sharp insight per slide improves readability and save intent.',
    ],
    authenticityNote:
      'Representative layout frames illustrating the educational carousel and short-form reel formats developed for Dhruv Thakkar.',
    samples: [
      {
        id: 'dt-1',
        title: 'Educational Carousel Framework',
        format: 'Multi-Slide Instagram Carousel',
        caption: 'Swipeable myth-vs-fact fitness carousel structured for high saveability.',
        themeBg: '#1E1B18',
        themeText: '#F6EFEA',
        themeAccent: '#D97757',
        headline: '5 GYM HABITS THAT ACTUALLY BUILD CONSISTENCY',
        subcopy: 'Slide 01 / 06 · Save this before your next upper-body session',
        deliverableTag: 'Educational Carousel',
        visualType: 'dhruv-carousel',
      },
      {
        id: 'dt-2',
        title: 'Short-Form Reel & Meme Hook',
        format: '9:16 Reel Cover & Hook',
        caption: 'Relatable fitness humour paired with a clear creator-led takeaway.',
        themeBg: '#F4E6E6',
        themeText: '#2B2121',
        themeAccent: '#6E1D32',
        headline: 'POV: YOU SAID "LIGHT SESSION" TODAY',
        subcopy: 'Short-form video pacing · Captions · Relatable creator storytelling',
        deliverableTag: 'Short-Form Reel',
        visualType: 'dhruv-reel',
      },
    ],
  },
  {
    id: 'acerush',
    number: '03',
    title: 'Acerush',
    category: 'Sports Marketing · Product Communication',
    workType: 'Client & Agency Work',
    filterGroup: 'client',
    organisation: 'Keynextdoor',
    summary:
      'Pickleball & padel product communication, tournament sponsorship creatives, and brand awareness under "Acerush. Ace the Momentum."',
    brandPalette: ['#0F1115', '#FACC15', '#84CC16'],
    tagline: 'Acerush. Ace the Momentum.',
    focusAreas: [
      'Pickleball & padel product communication',
      'Sports product creatives',
      'Product feature highlights',
      'Tournament sponsorship communication',
      'Promotional campaigns',
      'Brand awareness content',
    ],
    brandIntro:
      'Acerush is an energetic sports equipment brand crafting paddles and gear for the rapidly growing pickleball and padel community.',
    objective:
      'Position Acerush as a performance-driven, modern racquet-sports brand by communicating product engineering clearly and amplifying tournament sponsorship presence.',
    targetAudience:
      'Pickleball and padel players, weekend club athletes, tournament participants, and urban racquet-sport enthusiasts.',
    challenge:
      'Introducing technical paddle features (grip, sweet spot, control) in a fast-moving social feed while building hype around live tournament sponsorships.',
    creativeStrategy:
      'Used Acerush’s high-voltage black, electric yellow, and neon green palette with the rallying line "Acerush. Ace the Momentum." to merge sleek product spotlight cards with match-day energy.',
    roleAndContribution: [
      'Crafted product feature callouts for pickleball and padel equipment',
      'Designed tournament sponsorship and promotional campaign creatives',
      'Planned awareness content connecting product specs to on-court performance',
      'Coordinated visual storytelling and reel edits',
    ],
    executionHighlights: [
      'Black, electric yellow, and neon green product specification visuals',
      'Tournament sponsorship announcements and event momentum posts',
      'Action-oriented copy built around "Acerush. Ace the Momentum."',
    ],
    keyLearnings: [
      'Sports audiences respond best when product features are translated directly into how they feel on court—speed, precision, and momentum.',
    ],
    authenticityNote:
      'Built strictly using Acerush’s brand palette (Black, Electric Yellow, Neon Green) and official tagline "Acerush. Ace the Momentum."',
    samples: [
      {
        id: 'ar-1',
        title: 'Pickleball & Padel Product Creative',
        format: 'Product Feature Highlight',
        caption: 'High-contrast product spec board highlighting paddle control and court momentum.',
        themeBg: '#0F1115',
        themeText: '#FFFFFF',
        themeAccent: '#FACC15',
        headline: 'ACERUSH. ACE THE MOMENTUM.',
        subcopy: 'Carbon-faced precision · Balanced sweet spot · Built for pickleball & padel',
        deliverableTag: 'Product Communication',
        visualType: 'acerush-paddle',
      },
      {
        id: 'ar-2',
        title: 'Tournament Sponsorship Creative',
        format: 'Event & Promo Post',
        caption: 'Electric yellow & neon green tournament communication announcing court presence.',
        themeBg: '#171A21',
        themeText: '#FFFFFF',
        themeAccent: '#84CC16',
        headline: 'OFFICIAL COURT PARTNER · MATCH DAY ENERGY',
        subcopy: 'Tournament Sponsorship · Community Rally · Gear Showcase',
        deliverableTag: 'Tournament Campaign',
        visualType: 'acerush-tournament',
      },
    ],
  },
  {
    id: 'hunky-dory-gemini',
    number: '04',
    title: 'Hunky Dory & Google Gemini',
    category: 'Campaign Experience',
    workType: 'Client & Agency Work',
    filterGroup: 'client',
    organisation: 'Tru Talent Management',
    summary:
      'Campaign-related contributions, brand communication exposure, and creative coordination involving Hunky Dory and Google Gemini.',
    brandPalette: ['#2B2121', '#E8D6CF', '#6E1D32'],
    focusAreas: [
      'Campaign references',
      'Brand communication',
      'Creative & campaign-related contributions',
      'Relevant visual references',
    ],
    brandIntro:
      'Through Tru Talent Management, gained firsthand exposure to integrated campaign workflows involving Hunky Dory and Google Gemini.',
    objective:
      'Support campaign communication and creative alignment across talent-driven deliverables while ensuring brand messaging remained cohesive and timely.',
    targetAudience:
      'Digital-first young audiences and creators engaging with lifestyle, snack/consumer culture, and everyday AI-assisted creativity.',
    challenge:
      'Balancing fast-moving campaign timelines with strict brand guidelines across multi-stakeholder creative briefs.',
    creativeStrategy:
      'Focused on crisp campaign reference organisation, brand-safe messaging cues, and aligning visual storytelling concepts with each brand’s distinct personality.',
    roleAndContribution: [
      'Contributed to campaign-related creative planning and reference curation',
      'Supported brand communication alignment across campaign briefs',
      'Gained practical exposure to talent-management campaign coordination',
    ],
    executionHighlights: [
      'Structured campaign reference boards and creative talking points',
      'Cross-checked brand tone and communication accuracy across deliverables',
    ],
    keyLearnings: [
      'Large-scale brand campaigns depend on clear documentation, aligned creative references, and disciplined communication between talent and brand teams.',
    ],
    authenticityNote:
      'Documents personal campaign-related contributions and brand communication exposure during tenure at Tru Talent Management without overstating ownership.',
    samples: [
      {
        id: 'tt-1',
        title: 'Campaign Reference & Brand Alignment',
        format: 'Campaign Communication Brief',
        caption: 'Structured creative reference alignment for Hunky Dory & Google Gemini campaign deliverables.',
        themeBg: '#F4E6E6',
        themeText: '#2B2121',
        themeAccent: '#6E1D32',
        headline: 'BRAND COMMUNICATION & CAMPAIGN COORDINATION',
        subcopy: 'Hunky Dory · Google Gemini · Creative References & Messaging Alignment',
        deliverableTag: 'Campaign Exposure',
        visualType: 'trutalent-campaign',
      },
    ],
  },
  {
    id: 'great-bond-media',
    number: '05',
    title: 'Great Bond Media',
    category: 'Content Writing · Healthcare & Lifestyle',
    workType: 'Client & Agency Work',
    filterGroup: 'client',
    organisation: 'Great Bond Media',
    summary:
      'Social media copywriting, awareness concepts, and on-set shoot participation for eye-care hospitals and shopping malls.',
    brandPalette: ['#FBF8F6', '#4A3B3B', '#B06E79'],
    focusAreas: [
      'Healthcare communication',
      'Eye-care awareness content',
      'Shopping mall content',
      'Social media copywriting',
      'Shoot-related content',
    ],
    brandIntro:
      'At Great Bond Media, I worked across two contrasting verticals—medical eye-care hospitals requiring empathetic clarity and vibrant shopping malls driven by footfall and lifestyle experiences.',
    objective:
      'Craft audience-appropriate social media copy and content ideas that build patient trust in healthcare and excitement around retail & lifestyle destinations.',
    targetAudience:
      'Families and patients seeking reliable eye-care information, alongside urban shoppers and weekend visitors exploring mall events and dining.',
    challenge:
      'Shifting seamlessly between sensitive, informative medical communication and upbeat, trend-led retail lifestyle copy.',
    creativeStrategy:
      'For eye-care hospitals, translated clinical topics into reassuring, bite-sized awareness posts. For shopping malls, leaned into experiential storytelling, festive moments, and interactive shoot concepts.',
    roleAndContribution: [
      'Wrote social media captions, carousel copy, and content concepts',
      'Created awareness-led content for eye-care hospitals',
      'Developed lifestyle and promotional ideas for shopping malls',
      'Participated directly in on-location shoots',
    ],
    executionHighlights: [
      'Patient-friendly eye-care awareness series breaking down myths and check-up reminders',
      'Vibrant shopping mall event, fashion, and dining copy paired with on-site shoot coverage',
    ],
    keyLearnings: [
      'Great copywriting starts with empathy—understanding whether your reader needs reassurance (healthcare) or inspiration (retail lifestyle).',
    ],
    authenticityNote:
      'Showcases the dual-vertical copywriting and shoot participation responsibilities carried out at Great Bond Media.',
    samples: [
      {
        id: 'gbm-1',
        title: 'Eye-Care Awareness Copy',
        format: 'Healthcare Social Copy',
        caption: 'Empathetic, accessible awareness messaging simplifying clinical eye-care habits.',
        themeBg: '#FFFFFF',
        themeText: '#2B2121',
        themeAccent: '#6E1D32',
        headline: 'CLEAR VISION STARTS WITH EVERYDAY CARE',
        subcopy: 'Screen breaks · Routine check-ups · Patient-first healthcare communication',
        deliverableTag: 'Eye-Care Hospitals',
        visualType: 'greatbond-eyecare',
      },
      {
        id: 'gbm-2',
        title: 'Shopping Mall Lifestyle Content',
        format: 'Retail & Shoot Concept',
        caption: 'Experience-led copy and on-ground shoot storytelling for shopping destinations.',
        themeBg: '#F4E6E6',
        themeText: '#2B2121',
        themeAccent: '#8C3B4E',
        headline: 'WEEKEND PLANS, CURATED UNDER ONE ROOF',
        subcopy: 'Retail trends · Dining · Festive activations · On-location shoot reels',
        deliverableTag: 'Shopping Malls',
        visualType: 'greatbond-mall',
      },
    ],
  },
  {
    id: 'neutrendz-seo',
    number: '06',
    title: 'NEUTRENDZ SEO',
    category: 'Search Engine Optimisation',
    workType: 'Internship Experience',
    filterGroup: 'performance',
    organisation: 'NEUTRENDZ',
    summary:
      'Hands-on keyword research, competitor benchmarking, on-page SEO, and website visibility audits using SEMrush, Ahrefs, and GA4.',
    brandPalette: ['#2B2121', '#F6EFEA', '#6E1D32'],
    focusAreas: [
      'Keyword research',
      'SEO analysis',
      'Competitor research',
      'Website optimisation',
      'SEO tools & practical learning',
    ],
    brandIntro:
      'Completed an SEO Internship at NEUTRENDZ focused on understanding how organic search visibility is researched, audited, and improved systematically.',
    objective:
      'Identify high-intent keyword opportunities, spot on-page optimisation gaps, and benchmark competitor search strategies to strengthen organic discoverability.',
    targetAudience:
      'Search users actively researching relevant products and services across informational and commercial search queries.',
    challenge:
      'Uncovering realistic ranking opportunities against established competitors while ensuring technical and content elements aligned with search intent.',
    creativeStrategy:
      'Combined structured tool-based diagnostics (SEMrush, Ahrefs, Google Analytics) with human-first content structuring—aligning meta titles, headings, and internal clarity.',
    roleAndContribution: [
      'Conducted keyword research and search-intent grouping',
      'Performed competitor domain and content gap analyses',
      'Executed on-page SEO checks (titles, meta descriptions, headings, content clarity)',
      'Assisted with SEO audits and website visibility tracking',
    ],
    executionHighlights: [
      'Keyword opportunity matrices mapped via SEMrush & Ahrefs',
      'On-page SEO audit checklists covering metadata, heading hierarchy, and crawl hygiene',
      'Organic traffic & visibility observation through Google Analytics',
    ],
    keyLearnings: [
      'SEO is where analytical discipline meets user empathy—ranking starts with answering what people are genuinely searching for.',
    ],
    authenticityNote:
      'Workflow board reflects the actual tools (SEMrush, Ahrefs, Google Analytics) and SEO audit methodologies practised during the NEUTRENDZ internship.',
    samples: [
      {
        id: 'seo-1',
        title: 'Keyword & On-Page Audit Workflow',
        format: 'SEO Diagnostic Framework',
        caption: 'Structured keyword clustering, competitor gap mapping, and on-page checklist.',
        themeBg: '#2B2121',
        themeText: '#FBF8F6',
        themeAccent: '#D89CA6',
        headline: 'KEYWORD RESEARCH · COMPETITOR GAPS · ON-PAGE AUDITS',
        subcopy: 'Tooling: SEMrush · Ahrefs · Google Analytics 4',
        deliverableTag: 'Organic Search',
        visualType: 'neutrendz-seo',
      },
    ],
  },
  {
    id: 'meta-ads',
    number: '07',
    title: 'Meta Ads',
    category: 'Paid Digital Marketing',
    workType: 'Freelance Work',
    filterGroup: 'performance',
    organisation: 'Freelance Experience',
    summary:
      'Paid social campaign setup, objective alignment, audience targeting, and ad creative development across Meta platforms.',
    brandPalette: ['#2B2121', '#EEDDDD', '#6E1D32'],
    focusAreas: [
      'Meta advertising',
      'Campaign objectives',
      'Audience targeting',
      'Ad creative development',
      'Campaign setup & review',
    ],
    brandIntro:
      'Through freelance paid-social work, I applied creative thinking alongside structured Meta Ads Manager setup to connect businesses with targeted audiences.',
    objective:
      'Structure paid social campaigns aligned with clear funnel objectives—matching the right creative hook with well-defined audience segments.',
    targetAudience:
      'Custom, interest-based, and location-segmented audiences across Instagram and Facebook feeds, Stories, and Reels.',
    challenge:
      'Preventing ad fatigue and wasted spend by ensuring creative hooks and audience targeting work together seamlessly.',
    creativeStrategy:
      'Built clean campaign architectures separating awareness/traffic goals from lead/conversion objectives, pairing crisp ad visuals with direct, benefit-led primary text and CTAs.',
    roleAndContribution: [
      'Selected appropriate Meta campaign objectives based on client goals',
      'Defined interest, demographic, and local audience targeting sets',
      'Developed ad creatives, hooks, and primary ad copy',
      'Configured campaign structure and reviewed delivery insights',
    ],
    executionHighlights: [
      'Objective-first campaign hierarchy (Campaign -> Ad Set -> Ad Creative)',
      'Multi-format creative adaptation across 4:5 Feed and 9:16 Reels/Stories',
    ],
    keyLearnings: [
      'Targeting alone cannot rescue weak creative—the first 3 seconds of an ad visual and headline do the heaviest lifting in paid social.',
    ],
    authenticityNote:
      'No fabricated ROAS or CTR numbers are displayed; this board documents the real campaign setup and targeting methodology practised.',
    samples: [
      {
        id: 'meta-1',
        title: 'Meta Ads Funnel & Creative Architecture',
        format: 'Paid Social Campaign Map',
        caption: 'Objective mapping, audience targeting layers, and multi-placement ad creative structure.',
        themeBg: '#F4E6E6',
        themeText: '#2B2121',
        themeAccent: '#6E1D32',
        headline: 'OBJECTIVE · TARGETING · AD CREATIVE ALIGNMENT',
        subcopy: 'Meta Ads Manager · Feed & Reels Placements · Audience Segmentation',
        deliverableTag: 'Paid Social',
        visualType: 'meta-ads-funnel',
      },
    ],
  },
];

export const SKILLS = [
  {
    category: 'Marketing & Strategy',
    description: 'Connecting audience psychology with structured brand growth.',
    items: [
      'Digital Marketing',
      'Brand Communication',
      'Content Strategy',
      'Audience Research',
      'Campaign Planning',
      'Influencer Marketing',
    ],
  },
  {
    category: 'Creative & Content',
    description: 'Translating brand voice into scroll-stopping stories and visuals.',
    items: [
      'Content Writing',
      'Copywriting',
      'Creative Ideation',
      'Social Media Management',
      'Reel Editing',
      'Visual Storytelling',
    ],
  },
  {
    category: 'Technical & Tools',
    description: 'Executing campaigns across search, paid social, and design suites.',
    items: [
      'SEO',
      'SEMrush',
      'Ahrefs',
      'Google Analytics 4',
      'Google Ads',
      'Meta Ads',
      'Canva',
      'Photopea',
      'Basic HTML',
    ],
  },
];

export const EDUCATION = {
  institution: 'Nagindas Khandwala College × IIDE – The Digital School',
  degree: "Bachelor's in Digital Business",
  years: '2023 – 2026',
  focusAreas: [
    'Digital Marketing',
    'Business Strategy',
    'Brand Management',
    'Advertising',
    'Consumer Behaviour',
  ],
};

export const CERTIFICATIONS = [
  {
    title: 'HubSpot SEO Certification',
    issuer: 'HubSpot Academy',
    focus: 'Search Engine Optimisation & Content Visibility',
  },
  {
    title: 'Google Ads Certification',
    issuer: 'Google Skillshop',
    focus: 'Search & Paid Campaign Fundamentals',
  },
  {
    title: 'NEUTRENDZ SEO Internship',
    issuer: 'NEUTRENDZ',
    focus: 'Keyword Research, Competitor Analysis & On-Page Audits',
  },
  {
    title: 'IIDE Inner Circle Content Club',
    issuer: 'IIDE – The Digital School',
    focus: 'Content Ideation, Storytelling & Creative Community',
  },
];

export const OBSESSIONS = [
  {
    title: 'Beauty & makeup brands',
    note: 'Clean packaging, shade-inclusive campaigns, and glow-first visual direction.',
    mood: 'Blush & Gloss',
    swatch: '#E8B4BC',
  },
  {
    title: 'Interesting brand campaigns',
    note: 'Dissecting why certain billboards, taglines, and launches stay rent-free in culture.',
    mood: 'Strategy Notes',
    swatch: '#6E1D32',
  },
  {
    title: 'Pinterest moodboards',
    note: 'Curating colour palettes, editorial poses, typography pairings, and flat-lays.',
    mood: 'Visual Archive',
    swatch: '#DFC7C1',
  },
  {
    title: 'Creative advertisements',
    note: 'Witty copywriting, crisp print minimalism, and storytelling that respects the viewer.',
    mood: 'Copy & Craft',
    swatch: '#2B2121',
  },
  {
    title: 'Social media trends',
    note: 'Tracking audio formats, meme timing, and how brands stay native without trying too hard.',
    mood: 'Culture Pulse',
    swatch: '#C07D87',
  },
  {
    title: 'Fashion & lifestyle aesthetics',
    note: 'Effortless silhouettes, warm sunlight, café corners, and understated luxury.',
    mood: 'Personal Style',
    swatch: '#F3DFD8',
  },
  {
    title: 'New content ideas',
    note: 'Always jotting down carousel hooks and reel transitions in my notes app.',
    mood: 'Idea Notebook',
    swatch: '#9D4B5E',
  },
];
