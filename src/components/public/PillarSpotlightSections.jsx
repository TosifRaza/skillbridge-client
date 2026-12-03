import { Link } from 'react-router-dom';
import CategoryIcon from '@/components/public/CategoryIcon';
import { formatINR } from '@/constants/services';
import {
  HiOutlineArrowRight,
  HiOutlineCheckBadge,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineMapPin,
  HiOutlineStar,
} from 'react-icons/hi2';

export const EverydayHelpSection = ({ categories = [], city = '', onPostLocalTask }) => {
  if (!categories.length) return null;

  return (
    <section id="everyday-help" className="border-b border-brand-line bg-brand-subtle py-16 lg:py-20">
      <div className="sb-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Editorial Photo Grid */}
        <div className="grid min-w-0 grid-cols-2 gap-4 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-brand-line bg-white">
            <img
              src="/images/marketplace/everyday-cleaning.webp"
              srcSet="/images/marketplace/everyday-cleaning-640.webp 640w, /images/marketplace/everyday-cleaning.webp 960w"
              sizes="(max-width: 1024px) 50vw, 20vw"
              width={960}
              height={716}
              loading="lazy"
              decoding="async"
              alt="Home cleaner wiping marble kitchen countertops"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-3.5">
              <p className="text-sm font-semibold text-brand-ink">Home &amp; Kitchen Upkeep</p>
              <p className="text-xs text-brand-muted">Routine &amp; deep cleaning</p>
            </div>
          </div>
          <div className="mt-6 overflow-hidden rounded-2xl border border-brand-line bg-white">
            <img
              src="/images/marketplace/everyday-moving.webp"
              srcSet="/images/marketplace/everyday-moving-640.webp 640w, /images/marketplace/everyday-moving.webp 960w"
              sizes="(max-width: 1024px) 50vw, 20vw"
              width={960}
              height={716}
              loading="lazy"
              decoding="async"
              alt="Two local helpers carrying labeled moving boxes"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="p-3.5">
              <p className="text-sm font-semibold text-brand-ink">Moving &amp; Heavy Lifting</p>
              <p className="text-xs text-brand-muted">Packing, loading &amp; setup</p>
            </div>
          </div>
        </div>

        {/* Category List & Location Discovery */}
        <div className="min-w-0 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-brand-accent px-3.5 py-1 text-xs font-semibold text-brand-primary sm:text-sm">
              Phase 1 • Everyday Local Help
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted sm:text-sm">
              <HiOutlineMapPin className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              {city ? `Showing availability for ${city}` : 'Location-aware local discovery'}
            </span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
            Dependable help for everyday local tasks
          </h2>
          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
            Book verified local helpers for house cleaning, apartment shifting, lawn and balcony care, event coordination, and practical household support.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {categories.map((cat) => {
              const priceText = formatINR(cat.startingPrice);
              return (
                <Link
                  key={cat.slug}
                  to={`/services/${cat.slug}`}
                  className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-brand-line bg-white p-4 transition hover:border-brand-primary/40 hover:shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-accent text-brand-primary">
                      <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-base font-bold text-brand-ink">{cat.name}</p>
                      <p className="truncate text-sm text-brand-muted">
                        {cat.subcategories?.slice(0, 2).join(' • ') || cat.shortDesc}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    {priceText && <p className="text-sm font-bold text-brand-primary">From {priceText}</p>}
                    <p className={`text-xs font-medium ${cat.availableInSelectedCity ? 'text-brand-success' : 'text-brand-muted'}`}>
                      {cat.availableInSelectedCity ? 'Bookable' : cat.availabilityLabel}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onPostLocalTask?.()}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-brand-hover"
            >
              Post a local task
              <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to="/services?pillar=everyday_help"
              className="text-[15px] font-semibold text-brand-ink transition hover:text-brand-primary"
            >
              View everyday services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomeServicesSection = ({ categories = [], city = '', onRequestCustomQuote }) => {
  if (!categories.length) return null;
  const anyOperational = categories.some((cat) => cat.isOperational);

  return (
    <section id="home-services" className="border-b border-brand-line bg-white py-16 lg:py-20">
      <div className="sb-container grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-brand-subtle px-3.5 py-1 text-xs font-semibold text-brand-dark ring-1 ring-brand-line sm:text-sm">
              Phase 2 • Professional Home Services
            </span>
            <span className="text-xs font-medium text-brand-muted sm:text-sm">
              {anyOperational
                ? `Active in ${city || 'supported cities'}`
                : 'Launch availability controlled per category'}
            </span>
          </div>

          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
            Skilled specialists for home repairs &amp; installations
          </h2>
          <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
            From electrical wiring and plumbing leaks to woodwork, painting, and AC or appliance servicing—structured home-service categories built for dependable doorstep visits.
          </p>

          <div className="mt-6 divide-y divide-brand-line overflow-hidden rounded-2xl border border-brand-line bg-white">
            {categories.map((cat) => {
              const priceText = formatINR(cat.startingPrice);
              return (
                <div
                  key={cat.slug}
                  className="flex flex-col justify-between gap-4 p-4 transition hover:bg-brand-subtle/60 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-line bg-brand-subtle text-brand-dark">
                      <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/services/${cat.slug}`}
                          className="text-[17px] font-bold text-brand-ink hover:text-brand-primary"
                        >
                          {cat.name}
                        </Link>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            cat.isOperational && cat.availableInSelectedCity
                              ? 'bg-emerald-50 text-brand-success'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {cat.availabilityLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-brand-muted">{cat.shortDesc}</p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">
                    {priceText && (
                      <span className="text-[15px] font-bold text-brand-ink">From {priceText}</span>
                    )}
                    {cat.isOperational && cat.availableInSelectedCity ? (
                      <Link
                        to={`/customer/jobs/post?category=${encodeURIComponent(cat.jobCategory || cat.name)}`}
                        className="inline-flex min-h-10 items-center gap-1 rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
                      >
                        Book
                        <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link
                        to={`/services/${cat.slug}`}
                        className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-brand-line bg-white px-4 py-2 text-sm font-semibold text-brand-ink transition hover:bg-brand-subtle"
                      >
                        Preview
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {!anyOperational && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-line bg-brand-subtle px-4 py-3.5 text-sm text-brand-muted">
              <span>
                Need an electrician, plumber, or appliance technician right away? Submit a custom requirement and our team can match available local partners.
              </span>
              <button
                type="button"
                onClick={() => onRequestCustomQuote?.('Electrical Work')}
                className="font-semibold text-brand-primary hover:text-brand-hover"
              >
                Request custom quote
              </button>
            </div>
          )}
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-brand-line bg-brand-subtle">
            <img
              src="/images/marketplace/home-plumbing.webp"
              srcSet="/images/marketplace/home-plumbing-640.webp 640w, /images/marketplace/home-plumbing.webp 960w"
              sizes="(max-width: 1024px) 100vw, 38vw"
              width={960}
              height={716}
              loading="lazy"
              decoding="async"
              alt="Skilled home technician adjusting a brass bathroom fixture"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="border-t border-brand-line bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Urban-grade home care
              </p>
              <p className="mt-1 text-lg font-bold text-brand-ink">
                Transparent scope before work begins
              </p>
              <p className="mt-1.5 text-[15px] text-brand-muted">
                Every booking confirms task requirements, schedule, and protected payment terms directly inside SkillBridge.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const DigitalFreelanceSection = ({
  categories = [],
  digitalProviders = [],
  onRequestDigitalProject,
}) => {
  if (!categories.length) return null;

  return (
    <section id="digital-freelance" className="border-b border-brand-line bg-brand-subtle py-16 lg:py-20">
      <div className="sb-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-brand-line bg-white">
              <img
                src="/images/marketplace/digital-creative.webp"
                srcSet="/images/marketplace/digital-creative-640.webp 640w, /images/marketplace/digital-creative.webp 960w"
                sizes="(max-width: 1024px) 100vw, 38vw"
                width={960}
                height={716}
                loading="lazy"
                decoding="async"
                alt="Digital designer and video editor working on an ultrawide display"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="border-t border-brand-line p-5">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-accent px-3.5 py-1 text-xs font-semibold text-brand-primary sm:text-sm">
                  <HiOutlineGlobeAlt className="h-4 w-4" aria-hidden="true" />
                  Location independent • Remote delivery
                </div>
                <p className="mt-2.5 text-lg font-bold text-brand-ink">
                  Hire digital specialists without city limits
                </p>
                <p className="mt-1.5 text-[15px] text-brand-muted">
                  Digital categories work across every region. Share files, agree on deliverables in chat, and release funds only after review.
                </p>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
              Phase 3 • Digital &amp; Freelance Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Remote talent for design, code, video &amp; operations
            </h2>
            <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
              No physical address needed. Explore digital disciplines, view configured packages or delivery estimates where published, or launch a custom remote brief.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {categories.map((cat) => {
                const priceText = formatINR(cat.startingPrice);
                const firstPackage = cat.packages?.[0];

                return (
                  <div
                    key={cat.slug}
                    className="flex flex-col justify-between rounded-xl border border-brand-line bg-white p-5 transition hover:border-brand-primary/40 hover:shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-accent text-brand-primary">
                          <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            cat.isOperational ? 'bg-emerald-50 text-brand-success' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {cat.isOperational ? 'Remote active' : 'Coming soon'}
                        </span>
                      </div>

                      <h3 className="mt-3 text-[17px] font-bold text-brand-ink">
                        <Link to={`/services/${cat.slug}`} className="hover:text-brand-primary">
                          {cat.name}
                        </Link>
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{cat.shortDesc}</p>

                      {(cat.deliveryEstimate || firstPackage?.deliveryEstimate) && (
                        <p className="mt-2.5 inline-flex items-center gap-1 text-sm font-medium text-brand-ink">
                          <HiOutlineClock className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                          Delivery: {cat.deliveryEstimate || firstPackage.deliveryEstimate}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-brand-line pt-3 text-sm">
                      <span className="font-semibold text-brand-ink">
                        {priceText ? `From ${priceText}` : 'Custom project scope'}
                      </span>
                      <Link
                        to={`/services/${cat.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-brand-primary hover:text-brand-hover"
                      >
                        {cat.isOperational ? 'Explore packages' : 'View details'}
                        <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}

              {/* Custom Remote Brief Card */}
              <div className="flex flex-col justify-between rounded-xl border border-dashed border-brand-primary/40 bg-brand-accent/60 p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-primary">Custom Digital Project</p>
                  <h3 className="mt-2 text-[17px] font-bold text-brand-ink">Need a tailored remote deliverable?</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                    Specify your project scope, deliverables, and deadline—no city or location permission required.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestDigitalProject?.()}
                  className="mt-4 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-hover"
                >
                  Request remote project
                  <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {digitalProviders.length > 0 && (
              <div className="mt-6 rounded-xl border border-brand-line bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Active Digital Specialists
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {digitalProviders.slice(0, 4).map((provider) => (
                    <div
                      key={provider._id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-brand-line bg-brand-subtle/60 px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-sm font-semibold text-brand-ink">
                            {provider.displayName}
                          </span>
                          {provider.isVerified && (
                            <HiOutlineCheckBadge className="h-4 w-4 shrink-0 text-brand-success" title="ID Verified" />
                          )}
                        </div>
                        <p className="truncate text-xs text-brand-muted">
                          {provider.skills?.slice(0, 2).join(', ')}
                        </p>
                      </div>
                      {provider.totalReviews > 0 && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-brand-ink">
                          <HiOutlineStar className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                          {provider.averageRating.toFixed(1)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
