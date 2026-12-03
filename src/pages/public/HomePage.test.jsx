import { afterEach, describe, expect, test, vi, beforeEach } from 'vitest';
import { cleanup, render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import authReducer from '@/store/slices/authSlice';
import locationReducer from '@/store/slices/locationSlice';
import jobReducer from '@/store/slices/jobSlice';
import PublicLayout from '@/components/layout/PublicLayout';
import HomePage from '@/pages/public/HomePage';
import * as marketplaceApi from '@/api/marketplaceApi';
import '@testing-library/jest-dom/vitest';

vi.mock('@/api/marketplaceApi', async () => {
  const actual = await vi.importActual('@/api/marketplaceApi');
  return {
    ...actual,
    fetchLandingData: vi.fn(),
    searchMarketplace: vi.fn(),
  };
});

const mockLandingPayload = {
  hero: {
    eyebrow: 'HYBRID SERVICE MARKETPLACE',
    headline: 'Every skill. Every service. One platform.',
    description: 'Book everyday helpers, home pros, and digital freelancers.',
    primaryCtaLabel: 'Explore Services',
    secondaryCtaLabel: 'Post a Job',
    tags: ['House Cleaning', 'Electrical Work', 'Web & App Development'],
  },
  promoBanner: {
    enabled: true,
    badge: 'Live Coverage',
    title: 'Everyday Help is open across supported cities.',
    subtitle: '',
    ctaLabel: 'Post a custom job',
    ctaHref: '#custom-job-section',
  },
  supportedLocations: [
    { city: 'Mumbai', state: 'Maharashtra', isActive: true },
    { city: 'Kolkata', state: 'West Bengal', isActive: true },
  ],
  sectionOrder: [
    'explore_all',
    'popular_services',
    'everyday_help',
    'home_services',
    'digital_freelance',
    'custom_job',
    'how_it_works',
    'trust_safety',
    'become_partner',
    'testimonials',
    'faqs',
  ],
  categories: [
    {
      slug: 'house-cleaning',
      name: 'House Cleaning',
      jobCategory: 'House Cleaning',
      pillar: 'everyday_help',
      serviceType: 'local',
      requiresLocation: true,
      shortDesc: 'Deep cleans and regular upkeep.',
      iconKey: 'sparkles',
      imageUrl: '/images/marketplace/everyday-cleaning.webp',
      startingPrice: 449,
      isOperational: true,
      availableInSelectedCity: true,
      availabilityStatus: 'operational',
      availabilityLabel: 'Available in Mumbai',
      isFeatured: true,
      metrics: { providerCount: 1, verifiedProviderCount: 1, averageRating: null, reviewCount: 0 },
    },
    {
      slug: 'electrical-work',
      name: 'Electrical Work',
      jobCategory: 'Electrical Work',
      pillar: 'home_services',
      serviceType: 'local',
      requiresLocation: true,
      shortDesc: 'Wiring and switchboards.',
      iconKey: 'bolt',
      imageUrl: '/images/marketplace/hero-home-pro.webp',
      startingPrice: null,
      isOperational: false,
      availableInSelectedCity: false,
      availabilityStatus: 'coming_soon',
      availabilityLabel: 'Coming soon',
      isFeatured: false,
      metrics: { providerCount: 0, verifiedProviderCount: 0, averageRating: null, reviewCount: 0 },
    },
    {
      slug: 'web-app-development',
      name: 'Web & App Development',
      jobCategory: 'Web & App Development',
      pillar: 'digital_freelance',
      serviceType: 'digital',
      requiresLocation: false,
      shortDesc: 'Websites and React apps.',
      iconKey: 'code',
      imageUrl: '/images/marketplace/hero-digital-pro.webp',
      startingPrice: null,
      isOperational: false,
      availableInSelectedCity: false,
      availabilityStatus: 'coming_soon',
      availabilityLabel: 'Coming soon',
      isFeatured: false,
      metrics: { providerCount: 0, verifiedProviderCount: 0, averageRating: null, reviewCount: 0 },
    },
  ],
  pillars: {
    everyday_help: [
      {
        slug: 'house-cleaning',
        name: 'House Cleaning',
        jobCategory: 'House Cleaning',
        pillar: 'everyday_help',
        serviceType: 'local',
        requiresLocation: true,
        shortDesc: 'Deep cleans and regular upkeep.',
        iconKey: 'sparkles',
        imageUrl: '/images/marketplace/everyday-cleaning.webp',
        startingPrice: 449,
        isOperational: true,
        availableInSelectedCity: true,
        availabilityStatus: 'operational',
        availabilityLabel: 'Available in Mumbai',
        metrics: { providerCount: 1, verifiedProviderCount: 1, averageRating: null, reviewCount: 0 },
      },
    ],
    home_services: [
      {
        slug: 'electrical-work',
        name: 'Electrical Work',
        jobCategory: 'Electrical Work',
        pillar: 'home_services',
        serviceType: 'local',
        requiresLocation: true,
        shortDesc: 'Wiring and switchboards.',
        iconKey: 'bolt',
        imageUrl: '/images/marketplace/hero-home-pro.webp',
        startingPrice: null,
        isOperational: false,
        availableInSelectedCity: false,
        availabilityStatus: 'coming_soon',
        availabilityLabel: 'Coming soon',
        metrics: { providerCount: 0, verifiedProviderCount: 0, averageRating: null, reviewCount: 0 },
      },
    ],
    digital_freelance: [
      {
        slug: 'web-app-development',
        name: 'Web & App Development',
        jobCategory: 'Web & App Development',
        pillar: 'digital_freelance',
        serviceType: 'digital',
        requiresLocation: false,
        shortDesc: 'Websites and React apps.',
        iconKey: 'code',
        imageUrl: '/images/marketplace/hero-digital-pro.webp',
        startingPrice: null,
        isOperational: false,
        availableInSelectedCity: false,
        availabilityStatus: 'coming_soon',
        availabilityLabel: 'Coming soon',
        metrics: { providerCount: 0, verifiedProviderCount: 0, averageRating: null, reviewCount: 0 },
      },
    ],
  },
  popularServices: [
    {
      slug: 'house-cleaning',
      name: 'House Cleaning',
      jobCategory: 'House Cleaning',
      pillar: 'everyday_help',
      serviceType: 'local',
      requiresLocation: true,
      shortDesc: 'Deep cleans and regular upkeep.',
      iconKey: 'sparkles',
      imageUrl: '/images/marketplace/everyday-cleaning.webp',
      startingPrice: 449,
      isOperational: true,
      availableInSelectedCity: true,
      availabilityStatus: 'operational',
      availabilityLabel: 'Available in Mumbai',
      metrics: { providerCount: 1, verifiedProviderCount: 1, averageRating: null, reviewCount: 0 },
    },
  ],
  digitalProviders: [],
  testimonials: [],
  faqs: [
    {
      question: 'How does SkillBridge work?',
      answer: 'Browse categories or post custom requirements, compare verified partners, and settle securely.',
    },
    {
      question: 'Can I hire a remote freelancer?',
      answer: 'Yes, Digital & Freelance categories do not require physical city selection.',
    },
  ],
  socialLinks: {},
  platformStats: {
    operationalCategories: 1,
    supportedCitiesCount: 2,
    completedJobs: 0,
    verifiedProviders: 0,
    platformCommissionPercent: 5,
  },
};

function renderWithStore(initialPath = '/') {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      location: locationReducer,
      job: jobReducer,
    },
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialPath]}>
        <Routes>
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
          </Route>
          <Route path="/auth/login" element={<div data-testid="login-screen">Login Screen</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe('Public Desktop Landing Page', () => {
  afterEach(() => {
    cleanup();
  });

  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    localStorage.clear();
  });

  test('renders hero, all 3 service pillars, honest coming-soon status, and hides unpopulated testimonials', async () => {
    marketplaceApi.fetchLandingData.mockResolvedValue(mockLandingPayload);

    renderWithStore('/');

    expect(await screen.findByRole('heading', { level: 1, name: /Every skill\. Every service\. One platform\./i })).toBeInTheDocument();
    expect(screen.getAllByText('House Cleaning').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Electrical Work').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Web & App Development').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Coming soon').length).toBeGreaterThan(0);
    expect(screen.queryByText(/Verified experiences on SkillBridge/i)).not.toBeInTheDocument();
  });

  test('universal search queries backend with debounce and toggles FAQ accordion', async () => {
    marketplaceApi.fetchLandingData.mockResolvedValue(mockLandingPayload);
    marketplaceApi.searchMarketplace.mockResolvedValue({
      query: 'build a website',
      categories: [mockLandingPayload.pillars.digital_freelance[0]],
      grouped: {
        everyday_help: [],
        home_services: [],
        digital_freelance: [mockLandingPayload.pillars.digital_freelance[0]],
      },
      providers: [],
      totalMatches: 1,
    });

    renderWithStore('/');
    const searchInput = await screen.findByLabelText(/What service do you need help with\?/i);
    fireEvent.change(searchInput, { target: { value: 'build a website' } });

    await waitFor(() => {
      expect(marketplaceApi.searchMarketplace).toHaveBeenCalledWith(
        { q: 'build a website', city: 'Mumbai' },
        expect.any(AbortSignal)
      );
    });

    const faqTrigger = screen.getByRole('button', { name: /Can I hire a remote freelancer\?/i });
    expect(faqTrigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(faqTrigger);
    expect(faqTrigger).toHaveAttribute('aria-expanded', 'true');
  });

  test('preserves custom job draft in sessionStorage when guest submits before signing in', async () => {
    marketplaceApi.fetchLandingData.mockResolvedValue(mockLandingPayload);

    renderWithStore('/');
    await screen.findByRole('heading', { name: /Can't find exactly what you need\?/i });

    fireEvent.click(screen.getByRole('button', { name: /Remote \/ Digital/i }));
    fireEvent.change(screen.getByLabelText(/Job title/i), { target: { value: 'Build company landing page' } });
    fireEvent.change(screen.getByLabelText(/Requirements & description/i), { target: { value: 'Responsive React site with contact form.' } });
    fireEvent.change(screen.getByLabelText(/Budget/i), { target: { value: '12000' } });

    fireEvent.click(screen.getByRole('button', { name: /Continue to sign in & post/i }));

    expect(await screen.findByTestId('login-screen')).toBeInTheDocument();
    const saved = JSON.parse(sessionStorage.getItem('skillbridge_pending_job_draft'));
    expect(saved.title).toBe('Build company landing page');
    expect(saved.serviceType).toBe('digital');
    expect(saved.budget).toBe('12000');
  });

  test('renders ErrorState and retries when landing API fails', async () => {
    marketplaceApi.fetchLandingData
      .mockRejectedValueOnce(new Error('Network down'))
      .mockResolvedValueOnce(mockLandingPayload);

    renderWithStore('/');
    expect(await screen.findByText(/Unable to load services right now/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Try again/i }));
    expect(await screen.findByText(/What can we help you with\?/i)).toBeInTheDocument();
  });
});
