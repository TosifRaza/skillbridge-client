import { useState } from 'react';
import ServiceCategoryCard from '@/components/public/ServiceCategoryCard';
import { PILLAR_METADATA } from '@/constants/services';
import { HiOutlineArrowRight, HiOutlineGlobeAlt, HiOutlineMapPin } from 'react-icons/hi2';

const PILLAR_KEYS = ['everyday_help', 'home_services', 'digital_freelance'];

const ExploreServicesSection = ({ pillars = {}, city = '', onPostCustomJob }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const visibleKeys = selectedFilter === 'all' ? PILLAR_KEYS : [selectedFilter];

  return (
    <section id="explore-services" className="border-b border-brand-line bg-brand-subtle py-16 lg:py-20">
      <div className="sb-container">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
              EXPLORE ALL SERVICES
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              What can we help you with?
            </h2>
            <p className="mt-2 max-w-2xl text-base text-brand-muted sm:text-lg">
              Browse every service pillar across local everyday help, skilled home technicians, and remote digital specialists.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onPostCustomJob?.('')}
            className="inline-flex items-center gap-1.5 self-start text-[15px] font-semibold text-brand-primary transition hover:text-brand-hover lg:self-auto"
          >
            Can&apos;t find your service? Post a custom job
            <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="Filter service pillars">
          {[
            { key: 'all', label: 'All services' },
            { key: 'everyday_help', label: 'Everyday help' },
            { key: 'home_services', label: 'Home professionals' },
            { key: 'digital_freelance', label: 'Digital & freelance' },
          ].map((tab) => {
            const active = selectedFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(tab.key)}
                className={`min-h-10 rounded-full px-5 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-brand-ink text-white shadow-sm'
                    : 'border border-brand-line bg-white text-brand-ink hover:border-slate-300 hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* All 3 Pillars */}
        <div className="mt-10 space-y-12">
          {visibleKeys.map((pillarKey) => {
            const meta = PILLAR_METADATA[pillarKey];
            const items = pillars[pillarKey] || [];
            if (!items.length) return null;

            return (
              <div key={pillarKey}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-brand-ink sm:text-2xl">{meta.title}</h3>
                    <p className="text-[15px] text-brand-muted">{meta.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-white px-3.5 py-1 text-xs font-medium text-brand-muted sm:text-sm">
                    {meta.requiresLocation ? (
                      <>
                        <HiOutlineMapPin className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                        {city ? `In-person in ${city}` : 'In-person services'}
                      </>
                    ) : (
                      <>
                        <HiOutlineGlobeAlt className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                        Remote • Any location
                      </>
                    )}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                  {items.map((category) => (
                    <ServiceCategoryCard key={category.slug} category={category} city={city} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExploreServicesSection;
