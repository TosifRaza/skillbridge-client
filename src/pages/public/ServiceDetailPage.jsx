import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { fetchCategoryBySlug } from '@/api/marketplaceApi';
import CategoryIcon from '@/components/public/CategoryIcon';
import ServiceCategoryCard from '@/components/public/ServiceCategoryCard';
import { ErrorState, LoadingSkeleton } from '@/components/public/MarketplaceState';
import { PILLAR_METADATA, formatINR } from '@/constants/services';
import {
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
  HiOutlineCheckBadge,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineMapPin,
  HiOutlineShieldCheck,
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
          <Link to="/services" className="text-sm font-semibold text-brand-primary hover:underline">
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
  const imgSrc = category.imageUrl || '/images/marketplace/everyday-cleaning.webp';

  return (
    <div className="min-h-screen bg-brand-subtle py-10 sm:py-14">
      <div className="sb-container space-y-10">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-muted transition hover:text-brand-ink"
        >
          <HiOutlineArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Explore Services
        </Link>

        {/* Hero Summary Card */}
        <section className="grid gap-8 overflow-hidden rounded-2xl border border-brand-line bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3 py-1 text-xs font-semibold text-brand-primary">
                <CategoryIcon iconKey={category.iconKey} className="h-3.5 w-3.5" />
                {pillarMeta?.title}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  isBookable ? 'bg-emerald-50 text-brand-success' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {category.availabilityLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-brand-muted">
                {category.requiresLocation ? (
                  <>
                    <HiOutlineMapPin className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                    In-person ({city})
                  </>
                ) : (
                  <>
                    <HiOutlineGlobeAlt className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
                    Remote • Any location
                  </>
                )}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-muted">
              {category.description || category.shortDesc}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-brand-line py-4 text-sm">
              <div>
                <span className="block text-xs text-brand-muted">Pricing</span>
                <span className="font-bold text-brand-ink">
                  {priceText ? `Starting at ${priceText}` : 'Custom project quote'}
                </span>
              </div>
              {category.estimatedDuration && (
                <div>
                  <span className="block text-xs text-brand-muted">Estimated duration</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand-ink">
                    <HiOutlineClock className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                    {category.estimatedDuration}
                  </span>
                </div>
              )}
              {category.metrics?.reviewCount > 0 && (
                <div>
                  <span className="block text-xs text-brand-muted">Verified reviews</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand-ink">
                    <HiOutlineStar className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                    {category.metrics.averageRating.toFixed(1)} ({category.metrics.reviewCount})
                  </span>
                </div>
              )}
            </div>

            {!isBookable && (
              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
                {category.availabilityStatus === 'coming_soon'
                  ? 'Standard catalog booking for this category is marked Coming Soon in marketplace settings. You can still submit a custom requirement or register as a partner.'
                  : `This local service is not active in ${city} yet. Switch cities above or submit a custom requirement.`}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={postJobUrl}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
              >
                {isBookable ? 'Book this service' : 'Post a custom request'}
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/auth/register?role=provider"
                className="inline-flex min-h-11 items-center rounded-lg border border-brand-line bg-white px-5 py-3 text-sm font-semibold text-brand-ink transition hover:bg-brand-subtle"
              >
                Offer this skill as a Partner
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={imgSrc}
              width={960}
              height={716}
              alt={category.name}
              className="aspect-[4/3] w-full rounded-xl border border-brand-line object-cover"
            />
          </div>
        </section>

        {/* Subcategories & Packages */}
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-brand-line bg-white p-6">
            <h2 className="text-lg font-bold text-brand-ink">Included tasks &amp; subcategories</h2>
            {category.subcategories?.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {category.subcategories.map((sub, idx) => (
                  <li key={sub} className="flex items-center gap-3 text-sm text-brand-ink">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-accent text-xs font-bold text-brand-primary">
                      {idx + 1}
                    </span>
                    {sub}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-brand-muted">
                Scope is customized to your posted requirements.
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-brand-line bg-white p-6">
            <h2 className="text-lg font-bold text-brand-ink">
              {category.packages?.length ? 'Configured service packages' : 'Trust & settlement terms'}
            </h2>

            {category.packages?.length > 0 ? (
              <div className="mt-4 space-y-3">
                {category.packages.map((pkg) => (
                  <div key={pkg.name} className="rounded-xl border border-brand-line bg-brand-subtle p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-brand-ink">{pkg.name}</p>
                      {pkg.price > 0 && <span className="font-bold text-brand-primary">{formatINR(pkg.price)}</span>}
                    </div>
                    {pkg.description && <p className="mt-1 text-xs text-brand-muted">{pkg.description}</p>}
                    {pkg.deliveryEstimate && (
                      <p className="mt-1.5 text-xs font-medium text-brand-ink">Est. delivery: {pkg.deliveryEstimate}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3 rounded-xl border border-brand-line bg-brand-subtle p-4">
                  <HiOutlineShieldCheck className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-brand-ink">Verified profiles &amp; protected settlement</p>
                    <p className="mt-1 text-xs text-brand-muted">
                      Worker ID verification badges reflect live admin approval, and contract payment requires completed-work confirmation.
                    </p>
                  </div>
                </div>
                {category.sampleProviders?.length > 0 && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                      Matching public partners ({category.metrics?.providerCount || category.sampleProviders.length})
                    </p>
                    <div className="mt-2 space-y-2">
                      {category.sampleProviders.map((worker) => (
                        <div
                          key={worker._id}
                          className="flex items-center justify-between rounded-lg border border-brand-line px-3 py-2 text-xs"
                        >
                          <span className="flex items-center gap-1.5 font-semibold text-brand-ink">
                            {worker.displayName}
                            {worker.isVerified && (
                              <HiOutlineCheckBadge className="h-4 w-4 text-brand-success" title="ID Verified" />
                            )}
                          </span>
                          <span className="text-brand-muted">
                            {worker.totalReviews > 0 ? `${worker.averageRating.toFixed(1)} (${worker.totalReviews})` : 'Active partner'}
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
          <section>
            <h2 className="text-xl font-bold text-brand-ink">Related in {pillarMeta?.title}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
