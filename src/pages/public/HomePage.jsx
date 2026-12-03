import { useMemo, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { useMarketplaceData } from '@/hooks/useMarketplaceData';
import HeroSection from '@/components/public/HeroSection';
import ExploreServicesSection from '@/components/public/ExploreServicesSection';
import FeaturedServicesSection from '@/components/public/FeaturedServicesSection';
import {
  DigitalFreelanceSection,
  EverydayHelpSection,
  HomeServicesSection,
} from '@/components/public/PillarSpotlightSections';
import CustomJobSection from '@/components/public/CustomJobSection';
import HowItWorksSection from '@/components/public/HowItWorksSection';
import TrustAndSafetySection from '@/components/public/TrustAndSafetySection';
import PartnerSection from '@/components/public/PartnerSection';
import TestimonialsSection from '@/components/public/TestimonialsSection';
import FAQSection from '@/components/public/FAQSection';
import { ErrorState, LoadingSkeleton } from '@/components/public/MarketplaceState';

const DEFAULT_SECTION_ORDER = [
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
];

const HomePage = () => {
  const navigate = useNavigate();
  const { city } = useAppSelector((state) => state.location);
  const outletContext = useOutletContext();
  const standaloneState = useMarketplaceData(city, { enabled: !outletContext });
  const { data, loading, error, reload } = outletContext || standaloneState;

  const [jobPrefill, setJobPrefill] = useState(null);

  const scrollToCustomJob = ({ title = '', category = '', serviceType = '' } = {}) => {
    setJobPrefill({
      key: Date.now(),
      ...(title ? { title } : {}),
      ...(category ? { category } : {}),
      ...(serviceType ? { serviceType } : {}),
    });
    const el = document.getElementById('custom-job-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTagClick = (tag) => {
    const categories = data?.categories || [];
    const matched = categories.find(
      (cat) => cat.name.toLowerCase() === tag.toLowerCase() || cat.keywords?.includes(tag.toLowerCase())
    );
    if (matched) {
      navigate(`/services/${matched.slug}`);
      return;
    }
    navigate(`/services?q=${encodeURIComponent(tag)}`);
  };

  const orderedSections = useMemo(() => {
    const order = data?.sectionOrder?.length ? data.sectionOrder : DEFAULT_SECTION_ORDER;
    return order;
  }, [data?.sectionOrder]);

  const structuredData = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'SkillBridge',
    description: 'Hybrid local and remote digital service marketplace.',
    url: typeof window !== 'undefined' ? window.location.origin : 'https://skillbridge.app',
  }), []);

  const renderSection = (sectionKey) => {
    switch (sectionKey) {
      case 'explore_all':
        return (
          <ExploreServicesSection
            key="explore_all"
            pillars={data?.pillars}
            city={city}
            onPostCustomJob={(queryTitle) => scrollToCustomJob({ title: queryTitle })}
          />
        );
      case 'popular_services':
        return (
          <FeaturedServicesSection
            key="popular_services"
            services={data?.popularServices}
            city={city}
          />
        );
      case 'everyday_help':
        return (
          <EverydayHelpSection
            key="everyday_help"
            categories={data?.pillars?.everyday_help}
            city={city}
            onPostLocalTask={() => scrollToCustomJob({ serviceType: 'local', category: 'House Cleaning' })}
          />
        );
      case 'home_services':
        return (
          <HomeServicesSection
            key="home_services"
            categories={data?.pillars?.home_services}
            city={city}
            onRequestCustomQuote={(catName) => scrollToCustomJob({ serviceType: 'local', category: catName })}
          />
        );
      case 'digital_freelance':
        return (
          <DigitalFreelanceSection
            key="digital_freelance"
            categories={data?.pillars?.digital_freelance}
            digitalProviders={data?.digitalProviders}
            onRequestDigitalProject={() => scrollToCustomJob({ serviceType: 'digital', category: 'Web & App Development' })}
          />
        );
      case 'custom_job':
        return (
          <CustomJobSection
            key="custom_job"
            prefill={jobPrefill}
            city={city}
          />
        );
      case 'how_it_works':
        return <HowItWorksSection key="how_it_works" />;
      case 'trust_safety':
        return (
          <TrustAndSafetySection
            key="trust_safety"
            platformCommissionPercent={data?.platformStats?.platformCommissionPercent}
          />
        );
      case 'become_partner':
        return (
          <PartnerSection
            key="become_partner"
            platformCommissionPercent={data?.platformStats?.platformCommissionPercent}
          />
        );
      case 'testimonials':
        return (
          <TestimonialsSection
            key="testimonials"
            testimonials={data?.testimonials}
            platformStats={data?.platformStats}
          />
        );
      case 'faqs':
        return <FAQSection key="faqs" faqs={data?.faqs} />;
      default:
        return null;
    }
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <HeroSection
        hero={data?.hero}
        promoBanner={data?.promoBanner}
        city={city}
        onSelectTag={handleTagClick}
        onRequestCustomJob={(queryTitle) => scrollToCustomJob({ title: queryTitle })}
      />

      {loading && !data ? (
        <div className="sb-container py-16">
          <LoadingSkeleton rows={3} columns={5} />
        </div>
      ) : error && !data ? (
        <div className="sb-container py-16">
          <ErrorState description={error} onRetry={reload} />
        </div>
      ) : (
        orderedSections.map((key) => renderSection(key))
      )}
    </div>
  );
};

export default HomePage;
