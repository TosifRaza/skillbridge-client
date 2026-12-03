import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { fetchCategoryBySlug } from '@/api/marketplaceApi';
import CategoryIcon from '@/components/public/CategoryIcon';
import ServiceCategoryCard from '@/components/public/ServiceCategoryCard';
import { ErrorState, LoadingSkeleton } from '@/components/public/MarketplaceState';
import { PILLAR_METADATA, formatINR, getCategoryMedia } from '@/constants/services';
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheckBadge,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineLockClosed,
  HiOutlineMapPin,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineStar,
} from 'react-icons/hi2';

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const { city } = useAppSelector((state) => state.location);
  const [state, setState] = useState({ loading: true, error: null, payload: null });

  useEffect(() => {
    let active = true;
    fetchCategoryBySlug(slug, city)
      .then((payload) => {
        if (active) setState({ loading: false, error: null, payload });
      })
      .catch((err) => {
        if (active) {
          setState({
            loading: false,
            error: err.response?.data?.message || 'Service category could not be loaded.',
            payload: null,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [slug, city]);

  if (state.loading) {
    return (
      <div className="sb-container py-12">
        <LoadingSkeleton rows={2} columns={3} />
      </div>
    );
  }

  if (state.error || !state.payload?.category) {
    return (
      <div className="sb-container py-14">
        <ErrorState
          title="Category unavailable"
          description={state.error || 'We could not find this service category.'}
        />
        <div className="mt-6 text-center">
          <Link to="/services" className="text-base font-semibold text-brand-primary hover:underline">
            Back to all services
          </Link>
        </div>
      </div>
    );
  }

  const { category, relatedCategories = [] } = state.payload;
  const pillarMeta = PILLAR_METADATA[category.pillar];
  const priceText = formatINR(category.startingPrice);
  const isBookable = Boolean(category.isOperational && category.availableInSelectedCity);
  const postJobUrl = `/customer/jobs/post?category=${encodeURIComponent(category.jobCategory || category.name)}&serviceType=${encodeURIComponent(category.serviceType)}`;
  const media = getCategoryMedia(category);

  const assurances = [
    {
      icon: HiOutlineCheckBadge,
      title: 'Visible verification status',
      description: 'Every provider profile displays admin-verified ID credentials before you hire.',
    },
    {
      icon: HiOutlineChatBubbleLeftRight,
      title: 'Aligned scope in chat',
      description: 'Discuss exact tasks, timing, and budget directly inside your job thread.',
    },
    {
      icon: HiOutlineLockClosed,
      title: 'Protected completion settlement',
      description: 'Funds stay tracked until work is submitted and reviewed on SkillBridge.',
    },
  ];

  return (
    <div className="min-h-screen bg-brand-subtle py-8 sm:py-12">
      <div className="sb-container space-y-8 lg:space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-brand-muted">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 font-semibold text-brand-ink transition hover:text-brand-primary"
          >
            <HiOutlineArrowLeft className="h-4 w-4" aria-hidden="true" />
            Explore Services
          </Link>
          {pillarMeta?.title && (
            <>
              <span aria-hidden="true">/</span>
              <Link
                to={`/services?pillar=${encodeURIComponent(category.pillar)}`}
                className="transition hover:text-brand-primary"
              >
                {pillarMeta.title}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="font-medium text-brand-primary">{category.name}</span>
        </nav>

        {/* Hero Split Card */}
        <section className="grid grid-cols-1 overflow-hidden rounded-3xl border border-brand-line bg-white shadow-[0_14px_36px_rgba(24,24,27,0.06)] lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:col-span-6 lg:p-12">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3.5 py-1 text-xs font-semibold text-brand-primary sm:text-sm">
                  <CategoryIcon iconKey={category.iconKey} className="h-4 w-4" />
                  {pillarMeta?.title}
                </span>
                <span
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold sm:text-sm ${
                    isBookable ? 'bg-emerald-50 text-brand-success' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {category.availabilityLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-line bg-brand-subtle px-3 py-1 text-xs font-medium text-brand-muted sm:text-sm">
                  {category.requiresLocation ? (
                    <>
                      <HiOutlineMapPin className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                      In-person ({city})
                    </>
                  ) : (
                    <>
                      <HiOutlineGlobeAlt className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                      Remote • Any location
                    </>
                  )}
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl lg:text-[46px] lg:leading-[1.1]">
                {category.name}
              </h1>
              <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
                {category.description || category.shortDesc}
              </p>

              {/* Key Highlights */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-brand-line bg-brand-subtle/70 p-4">
                  <span className="block text-xs font-medium uppercase tracking-wider text-brand-muted">
                    Pricing
                  </span>
                  <span className="mt-1 block text-base font-bold text-brand-ink">
                    {priceText ? `From ${priceText}` : 'Custom quote'}
                  </span>
                </div>

                <div className="rounded-2xl border border-brand-line bg-brand-subtle/70 p-4">
                  <span className="block text-xs font-medium uppercase tracking-wider text-brand-muted">
                    {category.estimatedDuration ? 'Est. duration' : 'Delivery mode'}
                  </span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-base font-bold text-brand-ink">
                    {category.estimatedDuration ? (
                      <>
                        <HiOutlineClock className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                        {category.estimatedDuration}
                      </>
                    ) : category.requiresLocation ? (
                      'Doorstep visit'
                    ) : (
                      'Remote delivery'
                    )}
                  </span>
                </div>

                <div className="rounded-2xl border border-brand-line bg-brand-subtle/70 p-4">
                  <span className="block text-xs font-medium uppercase tracking-wider text-brand-muted">
                    {category.metrics?.reviewCount > 0 ? 'Customer rating' : 'Marketplace status'}
                  </span>
                  {category.metrics?.reviewCount > 0 ? (
                    <span className="mt-1 inline-flex items-center gap-1 text-base font-bold text-brand-ink">
                      <HiOutlineStar className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                      {category.metrics.averageRating.toFixed(1)} ({category.metrics.reviewCount})
                    </span>
                  ) : (
                    <span className="mt-1 block text-base font-bold text-brand-ink">
                      {isBookable ? 'Open for booking' : 'Custom inquiry open'}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {!isBookable && (
                <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-3.5 text-sm leading-relaxed text-amber-950">
                  <HiOutlineSparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>
                    {category.availabilityStatus === 'coming_soon'
                      ? 'Standard catalog booking for this category is launching next. You can still submit a custom requirement right now or offer your skills as a partner.'
                      : `Standard local slots are not open in ${city} yet. Switch cities above or post a custom requirement.`}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Link
                  to={postJobUrl}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-brand-primary px-7 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:bg-brand-hover"
                >
                  {isBookable ? 'Book this service' : 'Post a custom request'}
                  <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/auth/register?role=provider"
                  className="inline-flex min-h-12 items-center rounded-xl border border-brand-line bg-white px-6 py-3 text-[15px] font-semibold text-brand-ink transition hover:bg-brand-subtle"
                >
                  Offer this skill as a Partner
                </Link>
              </div>
            </div>
          </div>

          <div className="relative min-h-[280px] border-t border-brand-line bg-brand-subtle lg:col-span-6 lg:min-h-[480px] lg:border-l lg:border-t-0">
            <img
              src={media.src}
              srcSet={media.srcSet}
              sizes="(max-width: 1024px) 100vw, 48vw"
              width={960}
              height={640}
              alt={category.name}
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Subcategories & Packages / Trust */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-brand-ink sm:text-2xl">
                  Included tasks &amp; subcategories
                </h2>
                <p className="mt-1 text-sm text-brand-muted sm:text-[15px]">
                  Pick a task below to pre-fill your requirement for {category.name}.
                </p>
              </div>
            </div>

            {category.subcategories?.length > 0 ? (
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {category.subcategories.map((sub, idx) => (
                  <Link
                    key={sub}
                    to={`${postJobUrl}&title=${encodeURIComponent(sub)}`}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-brand-line bg-brand-subtle/60 p-4 transition hover:border-brand-primary/40 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-xs font-bold text-brand-primary">
                        {idx + 1}
                      </span>
                      <span className="truncate text-[15px] font-semibold text-brand-ink group-hover:text-brand-primary">
                        {sub}
                      </span>
                    </div>
                    <HiOutlineArrowRight
                      className="h-4 w-4 shrink-0 text-brand-muted transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-base text-brand-muted">
                Scope is customized to your posted requirements.
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-brand-line bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
            <h2 className="font-display text-xl font-bold text-brand-ink sm:text-2xl">
              {category.packages?.length ? 'Configured service packages' : 'Trust & settlement terms'}
            </h2>
            <p className="mt-1 text-sm text-brand-muted sm:text-[15px]">
              {category.packages?.length
                ? 'Structured options configured directly for this category.'
                : 'Built-in safeguards protecting both customers and skilled professionals.'}
            </p>

            {category.packages?.length > 0 ? (
              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {category.packages.map((pkg) => (
                  <div key={pkg.name} className="rounded-2xl border border-brand-line bg-brand-subtle/70 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-base font-bold text-brand-ink">{pkg.name}</p>
                      {pkg.price > 0 && <span className="text-base font-bold text-brand-primary">{formatINR(pkg.price)}</span>}
                    </div>
                    {pkg.description && <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{pkg.description}</p>}
                    {pkg.deliveryEstimate && (
                      <p className="mt-2.5 text-sm font-medium text-brand-ink">Est. delivery: {pkg.deliveryEstimate}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 space-y-3.5">
                {assurances.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-brand-line bg-brand-subtle/60 p-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-brand-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold text-brand-ink">{item.title}</p>
                        <p className="mt-0.5 text-sm leading-relaxed text-brand-muted">{item.description}</p>
                      </div>
                    </div>
                  );
                })}

                {category.sampleProviders?.length > 0 && (
                  <div className="pt-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Matching public partners ({category.metrics?.providerCount || category.sampleProviders.length})
                    </p>
                    <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {category.sampleProviders.map((worker) => (
                        <div
                          key={worker._id}
                          className="flex items-center justify-between rounded-xl border border-brand-line bg-white px-4 py-3 text-sm"
                        >
                          <span className="flex min-w-0 items-center gap-1.5 font-semibold text-brand-ink">
                            <HiOutlineShieldCheck className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                            <span className="truncate">{worker.displayName}</span>
                            {worker.isVerified && (
                              <HiOutlineCheckBadge className="h-4 w-4 shrink-0 text-brand-success" title="ID Verified" />
                            )}
                          </span>
                          <span className="shrink-0 text-xs font-medium text-brand-muted">
                            {worker.totalReviews > 0 ? `${worker.averageRating.toFixed(1)} (${worker.totalReviews})` : 'Active'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Related Categories */}
        {relatedCategories.length > 0 && (
          <section className="pt-2">
            <h2 className="font-display text-2xl font-bold text-brand-ink">Related in {pillarMeta?.title}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relatedCategories.map((rel) => (
                <ServiceCategoryCard key={rel.slug} category={rel} city={city} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ServiceDetailPage;
