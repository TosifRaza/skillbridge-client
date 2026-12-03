export const PHASE_1_SERVICES = [
  {
    id: 'house-cleaning',
    name: 'House Cleaning',
    slug: '/services/house-cleaning',
    emoji: '🧹',
    shortDesc: 'Deep cleans, move-in/move-out, and regular maintenance.',
    startingPrice: '₹449',
    serviceType: 'local',
    popularTasks: ['Deep Home Cleaning', 'Kitchen & Bathroom Scrubbing', 'Move-in/Move-out Cleaning', 'Sofa & Carpet Vacuuming'],
  },
  {
    id: 'moving-help',
    name: 'Moving Help',
    slug: '/services/moving-help',
    emoji: '📦',
    shortDesc: 'Packing, loading, unloading, and furniture rearrangement.',
    startingPrice: '₹699',
    serviceType: 'local',
    popularTasks: ['Packing & Unpacking', 'Loading & Unloading Truck', 'Furniture Rearrangement', 'Office Relocation Help'],
  },
  {
    id: 'gardening',
    name: 'Gardening & Landscaping',
    slug: '/services/gardening',
    emoji: '🌿',
    shortDesc: 'Lawn mowing, weed pulling, and seasonal yard cleanup.',
    startingPrice: '₹399',
    serviceType: 'local',
    popularTasks: ['Lawn Mowing', 'Weed Removal', 'Tree Trimming', 'Seasonal Yard Cleanup'],
  },
  {
    id: 'event-staffing',
    name: 'Event Staffing',
    slug: '/services/event-staffing',
    emoji: '🎉',
    shortDesc: 'Party setup, servers, cleanup crews, and event helpers.',
    startingPrice: '₹599',
    serviceType: 'local',
    popularTasks: ['Party Setup & Decor', 'Waiters & Servers', 'Cleanup Crews', 'Bartending Assistance'],
  },
  {
    id: 'general-labor',
    name: 'General Labor',
    slug: '/services/general-labor',
    emoji: '🏋️',
    shortDesc: 'Garage organization, junk removal, and basic handyman help.',
    startingPrice: '₹349',
    serviceType: 'local',
    popularTasks: ['Garage Organization', 'Junk Removal', 'Assembly (Furniture/Appliances)', 'Warehouse Labor'],
  },
];

export const PILLAR_METADATA = {
  everyday_help: {
    key: 'everyday_help',
    phase: 1,
    title: 'Everyday Help',
    shortLabel: 'Everyday Help',
    badge: 'In-person local services',
    description: 'Dependable helping hands for cleaning, moving, garden care, event support, and household lifting.',
    requiresLocation: true,
    accentBg: 'bg-brand-accent',
    accentText: 'text-brand-primary',
  },
  home_services: {
    key: 'home_services',
    phase: 2,
    title: 'Professional Home Services',
    shortLabel: 'Home Services',
    badge: 'Skilled home technicians',
    description: 'Qualified electricians, plumbers, carpenters, painters, and appliance repair specialists.',
    requiresLocation: true,
    accentBg: 'bg-slate-100',
    accentText: 'text-brand-dark',
  },
  digital_freelance: {
    key: 'digital_freelance',
    phase: 3,
    title: 'Digital & Freelance Services',
    shortLabel: 'Digital & Freelance',
    badge: 'Remote • Location independent',
    description: 'Remote engineers, designers, editors, copywriters, and virtual assistants ready to collaborate online.',
    requiresLocation: false,
    accentBg: 'bg-brand-accent',
    accentText: 'text-brand-primary',
  },
};

export const ALL_JOB_CATEGORY_GROUPS = [
  {
    label: 'Phase 1 — Everyday Local Services',
    serviceType: 'local',
    categories: ['House Cleaning', 'Moving Help', 'Gardening & Landscaping', 'Event Staffing', 'General Labor'],
  },
  {
    label: 'Phase 2 — Professional Home Services',
    serviceType: 'local',
    categories: ['Electrical Work', 'Plumbing', 'Carpentry', 'Painting', 'Appliance Repair'],
  },
  {
    label: 'Phase 3 — Digital & Freelance Services',
    serviceType: 'digital',
    categories: [
      'Web & App Development',
      'Graphic Design',
      'Video & Audio Editing',
      'Content & Copywriting',
      'Data Entry & Virtual Assistance',
    ],
  },
];

export const CATEGORY_IMAGE_BY_SLUG = {
  'house-cleaning': '/images/marketplace/everyday-cleaning.webp',
  'moving-help': '/images/marketplace/everyday-moving.webp',
  gardening: '/images/marketplace/cat-gardening.webp',
  'event-staffing': '/images/marketplace/cat-event-staffing.webp',
  'general-labor': '/images/marketplace/cat-general-labor.webp',
  'electrical-work': '/images/marketplace/cat-electrical.webp',
  plumbing: '/images/marketplace/home-plumbing.webp',
  carpentry: '/images/marketplace/cat-carpentry.webp',
  painting: '/images/marketplace/cat-painting.webp',
  'appliance-repair': '/images/marketplace/hero-home-pro.webp',
  'web-app-development': '/images/marketplace/cat-web-development.webp',
  'graphic-design': '/images/marketplace/cat-graphic-design.webp',
  'video-audio-editing': '/images/marketplace/digital-creative.webp',
  'content-copywriting': '/images/marketplace/cat-content-writing.webp',
  'data-entry-va': '/images/marketplace/cat-data-entry.webp',
};

const LEGACY_SHARED_IMAGE_PATHS = new Set([
  '',
  '/images/marketplace/everyday-cleaning.webp',
  '/images/marketplace/everyday-moving.webp',
  '/images/marketplace/hero-local-help.webp',
  '/images/marketplace/hero-home-pro.webp',
  '/images/marketplace/home-plumbing.webp',
  '/images/marketplace/hero-digital-pro.webp',
  '/images/marketplace/digital-creative.webp',
]);

export const getCategoryMedia = (category) => {
  const mappedBySlug = category?.slug ? CATEGORY_IMAGE_BY_SLUG[category.slug] : '';
  const apiUrl = String(category?.imageUrl || '').trim();
  const hasCustomAdminImage = Boolean(apiUrl && !LEGACY_SHARED_IMAGE_PATHS.has(apiUrl));
  const src = hasCustomAdminImage
    ? apiUrl
    : mappedBySlug || apiUrl || '/images/marketplace/everyday-cleaning.webp';
  const srcSet = src.endsWith('.webp') && src.startsWith('/images/marketplace/')
    ? `${src.replace(/\.webp$/, '-640.webp')} 640w, ${src} 960w`
    : undefined;
  return { src, srcSet };
};

export const formatINR = (amount) => {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) return null;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
