import { useMemo, useState } from 'react';
import { Link, useOutletContext, useSearchParams } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { useMarketplaceData } from '@/hooks/useMarketplaceData';
import ServiceCategoryCard from '@/components/public/ServiceCategoryCard';
import { EmptyState, ErrorState, LoadingSkeleton } from '@/components/public/MarketplaceState';
import { PILLAR_METADATA } from '@/constants/services';
import { HiOutlineGlobeAlt, HiOutlineMagnifyingGlass, HiOutlineMapPin } from 'react-icons/hi2';

const ServicesPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { city } = useAppSelector((state) => state.location);
  const outletContext = useOutletContext();
  const standaloneState = useMarketplaceData(city, { enabled: !outletContext });
  const { data, loading, error, reload } = outletContext || standaloneState;

  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const activePillar = searchParams.get('pillar') || 'all';
  const [serviceMode, setServiceMode] = useState('all');

  const categories = useMemo(() => data?.categories || [], [data?.categories]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories.filter((cat) => {
      const matchesPillar = activePillar === 'all' || cat.pillar === activePillar;
      const matchesMode = serviceMode === 'all' || cat.serviceType === serviceMode;
      const haystack = `${cat.name} ${cat.shortDesc} ${(cat.subcategories || []).join(' ')} ${(cat.keywords || []).join(' ')}`.toLowerCase();
      const matchesSearch = !q || haystack.includes(q);
      return matchesPillar && matchesMode && matchesSearch;
    });
  }, [categories, searchQuery, activePillar, serviceMode]);

  const setPillarFilter = (pillarKey) => {
    const next = new URLSearchParams(searchParams);
    if (pillarKey === 'all') next.delete('pillar');
    else next.set('pillar', pillarKey);
    setSearchParams(next);
  };

  return (
    <div className="min-h-screen bg-brand-subtle py-10 sm:py-14">
      <div className="sb-container">
        <div className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
                SKILLBRIDGE CATALOG
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl lg:text-[42px]">
                Explore All Services
              </h1>
              <p className="mt-2 max-w-2xl text-base text-brand-muted sm:text-lg">
                Browse operational categories and upcoming launches across Everyday Help, Home Professionals, and Digital &amp; Freelance services.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-sm text-brand-muted">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-brand-line bg-brand-subtle px-3.5 py-2 font-medium text-brand-ink">
                <HiOutlineMapPin className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                Local city: {city}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-brand-line bg-brand-accent/70 px-3.5 py-2 font-medium text-brand-dark">
                <HiOutlineGlobeAlt className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                Remote work anywhere
              </span>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="relative min-w-0 lg:col-span-5">
              <HiOutlineMagnifyingGlass
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter catalog categories"
                placeholder="Filter by service name, task, or skill..."
                className="min-h-12 w-full rounded-xl border border-brand-line bg-brand-subtle py-3 pl-11 pr-4 text-[15px] text-brand-ink placeholder:text-brand-muted focus:border-brand-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:col-span-7 lg:justify-end">
              {[
                { key: 'all', label: 'All Pillars' },
                { key: 'everyday_help', label: 'Everyday Help' },
                { key: 'home_services', label: 'Home Services' },
                { key: 'digital_freelance', label: 'Digital & Freelance' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setPillarFilter(tab.key)}
                  className={`min-h-11 rounded-full px-5 py-2 text-sm font-semibold transition ${
                    activePillar === tab.key
                      ? 'bg-brand-ink text-white'
                      : 'border border-brand-line bg-white text-brand-ink hover:bg-brand-subtle'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              <select
                aria-label="Filter by local or remote"
                value={serviceMode}
                onChange={(e) => setServiceMode(e.target.value)}
                className="min-h-11 rounded-full border border-brand-line bg-white px-4 py-2 text-sm font-semibold text-brand-ink focus:border-brand-primary focus:outline-none"
              >
                <option value="all">Local &amp; Remote</option>
                <option value="local">In-person only</option>
                <option value="digital">Remote only</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-8">
          {loading && !data ? (
            <LoadingSkeleton rows={2} columns={4} />
          ) : error && !data ? (
            <ErrorState description={error} onRetry={reload} />
          ) : filteredCategories.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
              {filteredCategories.map((cat) => (
                <div key={cat.slug} className="flex flex-col">
                  <ServiceCategoryCard category={cat} city={city} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No matching categories"
              description="Adjust your search or pillar filter, or post a custom requirement for anything outside standard categories."
              actionLabel="Reset filters"
              onAction={() => {
                setSearchQuery('');
                setPillarFilter('all');
                setServiceMode('all');
              }}
            />
          )}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-brand-line bg-white p-6 shadow-sm sm:p-8">
          <div>
            <h2 className="font-display text-xl font-bold text-brand-ink sm:text-2xl">
              {PILLAR_METADATA[activePillar]?.title || 'Have a custom project or specific schedule?'}
            </h2>
            <p className="mt-1 text-base text-brand-muted">
              Post a custom local or remote requirement and compare incoming partner proposals.
            </p>
          </div>
          <Link
            to="/customer/jobs/post"
            className="inline-flex min-h-12 items-center rounded-xl bg-brand-primary px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-brand-hover"
          >
            Post a custom job
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
