export interface ReelItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  src: string;
  poster: string;
  durationLabel: string;
  aspect: 'portrait' | 'landscape';
  highlights: string[];
}

export interface ProductShootItem {
  id: string;
  number: string;
  title: string;
  style: string;
  description: string;
  src: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  tag: string;
  deliverables: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  serviceUsed: string;
  quote: string;
  metric: string;
}

export interface AdvantageItem {
  number: string;
  title: string;
  cardLabel: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface PlanItem {
  name: string;
  badge?: string;
  price: string;
  period: string;
  headline: string;
  subtitle: string;
  features: string[];
  footnote: string;
  footerNote: string;
  ctaText: string;
  highlighted?: boolean;
}

export const REELS_DATA: ReelItem[] = [
  {
    id: 'ai-commercials',
    number: '01',
    title: 'AI Commercials',
    category: 'Cinematic Brand Film',
    description:
      'Full-scale cinematic brand commercials crafted with AI direction, hyper-real lighting, and editorial pacing.',
    src: './media/ai-commercials.mp4',
    poster: './media/ai-commercials-poster.jpg',
    durationLabel: 'Commercial Cut',
    aspect: 'portrait',
    highlights: ['4K AI Direction', 'Brand Storytelling', 'Sound Design'],
  },
  {
    id: 'ai-commercial-reel',
    number: '02',
    title: 'AI Commercial Reels',
    category: 'High-Impact Short-Form Ad',
    description:
      'Scroll-stopping commercial reels engineered for social feeds, product launches, and paid ad conversion.',
    src: './media/ai-commercial-reel.mp4',
    poster: './media/ai-commercial-reel-poster.jpg',
    durationLabel: 'Ad Reel',
    aspect: 'portrait',
    highlights: ['Hook-First Pacing', 'Product Consistency', 'Ad Ready'],
  },
  {
    id: 'ai-creative-reels',
    number: '03',
    title: 'AI Creative Reels — Vol. 1',
    category: 'Trend-Driven Visual Story',
    description:
      'Imaginative, surreal, and trend-driven visual storytelling that keeps your brand unforgettable.',
    src: './media/ai-creative-reels.mp4',
    poster: './media/ai-creative-reels-poster.jpg',
    durationLabel: 'Creative Reel',
    aspect: 'portrait',
    highlights: ['Viral Aesthetics', 'Dynamic Transitions', 'Zero Studio Needed'],
  },
  {
    id: 'ai-creative-reels-2',
    number: '04',
    title: 'AI Creative Reels — Vol. 2',
    category: 'Trend-Driven Visual Story',
    description:
      'Dynamic AI-directed creative reel blending bold visual transitions and luxury brand aesthetics.',
    src: './media/ai-creative-reel-2.mp4',
    poster: './media/ai-creative-reel-2-poster.jpg',
    durationLabel: 'Creative Reel 2',
    aspect: 'portrait',
    highlights: ['AI Direction', 'Scroll-Stopping Motion', 'Zero Studio Needed'],
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: '01',
    title: 'AI Cinematic Commercials',
    description:
      'Cinematic brand films crafted to captivate audiences and elevate brand perception.',
    tag: 'Brand Films',
    deliverables: ['4K AI Direction', 'Sound Design', 'Editorial Cut'],
  },
  {
    number: '02',
    title: 'AI Product Shoots',
    description:
      'Premium product visuals that highlight every detail and make your products stand out.',
    tag: 'Luxury Stills',
    deliverables: ['Exact Packaging', 'Studio Lighting', 'No Shipping'],
  },
  {
    number: '03',
    title: 'AI Commercial Reels',
    description:
      'High-impact, cinematic short-form ads designed to capture attention and drive engagement.',
    tag: 'Performance Ads',
    deliverables: ['Hook-First Pacing', '9:16 & 16:9', 'Ad Ready'],
  },
  {
    number: '04',
    title: 'AI Creative Reels',
    description:
      'Trend-driven, visually engaging content that keeps your brand relevant and memorable.',
    tag: 'Social Growth',
    deliverables: ['Viral Aesthetics', 'Dynamic Motion', '48–72h Turnaround'],
  },
];

export const ADVANTAGES_DATA: AdvantageItem[] = [
  {
    number: '01',
    title: 'Creative Without Limits',
    cardLabel: 'Creative Freedom',
    description:
      'Unconventional concepts and imaginative visuals that take your brand beyond traditional production.',
  },
  {
    number: '02',
    title: 'Premium by Design',
    cardLabel: 'Premium Quality',
    description:
      'Every frame is crafted with attention to detail, aesthetics and brand identity.',
  },
  {
    number: '03',
    title: 'Faster Production',
    cardLabel: 'Faster Production',
    description:
      'Create high-quality campaigns in days, without the delays of conventional production.',
  },
  {
    number: '04',
    title: 'Cost-Effective Creativity',
    cardLabel: 'Cost-Effective Solutions',
    description:
      'Experience premium-quality visual production without the traditional studio and production costs.',
  },
];

export const PROCESS_DATA: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover & Understand',
    description:
      'We understand your brand, audience, goals and creative vision before getting started.',
  },
  {
    number: '02',
    title: 'Concept & Create',
    description:
      'Our creative team develops concepts, visual directions and AI-powered production tailored to your brand.',
  },
  {
    number: '03',
    title: 'Refine & Perfect',
    description:
      'We fine-tune every detail, ensuring the final visuals align with your brand identity and expectations.',
  },
  {
    number: '04',
    title: 'Deliver & Elevate',
    description:
      'Receive polished, ready-to-publish content designed to make your brand stand out.',
  },
];

export const PLANS_DATA: PlanItem[] = [
  {
    name: 'STARTER PLAN',
    price: '₹5,999',
    period: '/ MONTH',
    headline: 'Make Your First Impression Count.',
    subtitle: 'Your Digital Foundation',
    features: [
      'ReelCraft – 4 professionally edited Reels',
      'Visual Identity – 4 premium static/carousel creatives',
      'Daily Stories – 8 engaging Instagram Stories',
      'Profile Makeover – Instagram profile optimisation',
      'Caption Studio – Captions and hashtag strategy',
      'Content Blueprint – Monthly content calendar',
    ],
    footnote: 'Instagram exclusive · No physical shoot · No monthly performance report',
    footerNote: 'Perfect for brands building their digital presence.',
    ctaText: 'Choose Starter Plan',
  },
  {
    name: 'GROWTH PLAN',
    badge: 'MOST POPULAR',
    price: '₹14,999',
    period: '/ MONTH',
    headline: 'Turn Attention Into Brand Recognition.',
    subtitle: "Your Brand's Creative Evolution",
    features: [
      'ReelCraft Pro – 8 professionally edited Reels',
      'Creative Canvas – 6 premium static/carousel creatives',
      'StoryFlow – 12 engaging Instagram Stories',
      'Cinematic Ad Film – 1 premium commercial video',
      'Creative Direction – Unique concepts and content strategy',
      'ScriptLab – Reel concepts and scripting',
      'Visual Grading – Professional colour correction and grading',
      'Caption Studio – Captions and hashtag strategy',
      'Smart Scheduling – Content planning and publishing',
      'Community Connect – Basic engagement management',
      'Performance Review – Monthly content performance review',
    ],
    footnote:
      'No physical shoot · Commercial video production using client-provided footage/assets or an agreed production method.',
    footerNote: 'Perfect for brands ready to stand out and grow.',
    ctaText: 'Choose Growth Plan',
    highlighted: true,
  },
  {
    name: 'ELITE PLAN',
    price: '₹23,999',
    period: '/ MONTH',
    headline: 'Where Creativity Meets Brand Excellence.',
    subtitle: 'Your Complete Brand Experience',
    features: [
      'ReelCraft Signature – 12 professionally edited Reels',
      'Creative Canvas Plus – 8 premium static/carousel creatives',
      'StoryFlow Plus – 20 engaging Instagram Stories',
      'Cinematic Ad Films – 2 premium commercial videos',
      'Brand Vision – Advanced monthly content strategy',
      'Concept Studio – Exclusive creative concepts',
      'ScriptLab Pro – Professional scripting and storyboarding',
      'CinemaGrade – Premium video editing and colour grading',
      'Community Connect Plus – Community management',
      'Smart Scheduling – Content planning and publishing',
      'Priority Production – Priority content delivery',
      'Brand Insights – Monthly performance analysis',
    ],
    footnote:
      'No physical shoot · Commercial videos made using client-provided footage/assets or an agreed production method.',
    footerNote: 'Perfect for ambitious brands seeking a premium digital identity.',
    ctaText: 'Choose Elite Plan',
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    number: '01',
    question: 'Do I need a physical studio for an AI product shoot?',
    answer:
      'Not at all! We create studio-quality product visuals using AI, eliminating the need for traditional studios, expensive equipment and elaborate setups.',
  },
  {
    number: '02',
    question: 'Do I need to send my physical product?',
    answer:
      'In most cases, no. High-quality product photographs and references are usually enough to get started. Physical samples may be required for certain complex projects.',
  },
  {
    number: '03',
    question: 'Can you create a commercial without an actual video shoot?',
    answer:
      'Yes! We use AI-powered production techniques, creative direction and professional editing to transform concepts and product images into cinematic advertisements.',
  },
  {
    number: '04',
    question: 'Will the AI-generated visuals actually look like my product?',
    answer:
      "Our goal is to maintain your product's original identity, including its shape, packaging, colours, logo and important details. We use product references and careful refinement to achieve visual consistency.",
  },
  {
    number: '05',
    question: 'Will my brand logo and packaging remain accurate?',
    answer:
      'We take special care to preserve brand identity. We also review important packaging and logo details during production to minimise AI-generated inconsistencies.',
  },
  {
    number: '06',
    question: 'Is AI product photography more affordable than traditional photography?',
    answer:
      'AI-powered production can significantly reduce traditional studio, location and production expenses while offering greater creative flexibility.',
  },
  {
    number: '07',
    question: 'Can I request changes after seeing the first draft?',
    answer:
      'Yes! We provide revisions according to your selected package to ensure the final output meets the agreed creative direction.',
  },
];

export const PRODUCT_SHOOTS_DATA: ProductShootItem[] = [
  {
    id: 'botanical-noir',
    number: '01',
    title: 'Mélange Parfum — Botanical Noir',
    style: 'Warm Amber & Wood',
    description:
      'Moody studio lighting with sculpted wood, cacao, and fresh botanicals — zero physical set required.',
    src: './media/shoot-botanical.jpeg',
  },
  {
    id: 'obsidian-marble',
    number: '02',
    title: 'Mélange Parfum — Obsidian Marble',
    style: 'Minimalist Luxury',
    description:
      'Rim-lit frosted glass resting on dark veined marble, preserving exact bottle silhouette and typography.',
    src: './media/shoot-marble.jpeg',
  },
  {
    id: 'aquatic-packaging',
    number: '03',
    title: 'Mélange Aquatic — Editorial & Box',
    style: 'Brand & Packaging Fidelity',
    description:
      'Dramatic golden sunbeam highlighting both the bottle and original retail packaging with crisp logo accuracy.',
    src: './media/shoot-packaging.jpeg',
  },
  {
    id: 'high-speed-splash',
    number: '04',
    title: 'Mélange Parfum — Kinetic Splash',
    style: 'High-Speed Action',
    description:
      'Frozen mid-air water splash, citrus slices, and botanicals — studio-grade action without a wet set.',
    src: './media/shoot-splash.jpeg',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'melange-parfum',
    name: 'Aarav Mehta',
    role: 'Founder',
    company: 'Mélange Parfum',
    serviceUsed: 'AI Product Shoots',
    quote:
      'We needed luxury campaign visuals without flying products to a studio. Every single bottle curve, frosted glass texture, and label stayed 100% accurate — delivered in 3 days.',
    metric: '4× Faster Launch',
  },
  {
    id: 'velora-skincare',
    name: 'Neha Kapoor',
    role: 'Head of Brand',
    company: 'Velora Botanicals',
    serviceUsed: 'AI Commercial Reels',
    quote:
      'Our AI commercial reels outperformed our traditional studio shoot by a wide margin. The pacing, lighting, and storytelling immediately elevated how customers perceive our brand.',
    metric: '3.2× Ad Engagement',
  },
  {
    id: 'kinetix-gear',
    name: 'Rohan Deshmukh',
    role: 'Co-Founder',
    company: 'Kinetix Athletics',
    serviceUsed: 'AI Commercials',
    quote:
      'What normally takes weeks of crew, location scouting, and post-production was delivered in days at a fraction of the budget — and it looks like a global flagship film.',
    metric: '70% Cost Saved',
  },
  {
    id: 'solis-elixir',
    name: 'Simran Verma',
    role: 'Creative Lead',
    company: 'Solis Elixir',
    serviceUsed: 'AI Creative Reels',
    quote:
      'Ascendra understands both aesthetics and conversion. Their creative reels gave our Instagram feed a cohesive, high-fashion look that consistently stops the scroll.',
    metric: 'Delivered in 48h',
  },
];
