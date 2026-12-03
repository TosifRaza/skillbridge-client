import { Link } from 'react-router-dom';
import CategoryIcon from '@/components/public/CategoryIcon';
import { formatINR, getCategoryMedia } from '@/constants/services';
import {
  HiOutlineArrowRight,
  HiOutlineBolt,
  HiOutlineCheckBadge,
  HiOutlineCheckCircle,
  HiOutlineClock,
  HiOutlineComputerDesktop,
  HiOutlineMapPin,
  HiOutlinePencilSquare,
  HiOutlineShieldCheck,
  HiOutlineSquare3Stack3D,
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
              const media = getCategoryMedia(cat);
              return (
                <Link
                  key={cat.slug}
                  to={`/services/${cat.slug}`}
                  className="group flex min-w-0 items-center justify-between gap-3 rounded-xl border border-brand-line bg-white p-3.5 transition hover:border-brand-primary/40 hover:shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg border border-brand-line bg-brand-subtle">
                      <img
                        src={media.src}
                        srcSet={media.srcSet}
                        sizes="80px"
                        width={960}
                        height={640}
                        loading="lazy"
                        decoding="async"
                        alt={cat.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </div>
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
              const media = getCategoryMedia(cat);
              return (
                <div
                  key={cat.slug}
                  className="group flex flex-col justify-between gap-4 p-4 transition hover:bg-brand-subtle/60 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Link
                      to={`/services/${cat.slug}`}
                      className="h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-brand-line bg-brand-subtle"
                    >
                      <img
                        src={media.src}
                        srcSet={media.srcSet}
                        sizes="96px"
                        width={960}
                        height={640}
                        loading="lazy"
                        decoding="async"
                        alt={cat.name}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    </Link>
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

  const featuredCategory = categories.find((cat) => cat.slug === 'web-app-development') || categories[0];
  const compactCategories = categories.filter((cat) => cat.slug !== featuredCategory.slug);
  const featuredMedia = getCategoryMedia(featuredCategory);
  const featuredPrice = formatINR(featuredCategory.startingPrice);

  return (
    <section id="digital-freelance" className="border-b border-brand-line bg-brand-subtle py-14 lg:py-16">
      <div className="sb-container space-y-6">
        {/* Compact Split Header */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-accent px-3.5 py-1 text-xs font-semibold text-brand-primary sm:text-sm">
              <HiOutlineComputerDesktop className="h-4 w-4" aria-hidden="true" />
              <span>Phase 3 • Digital &amp; Freelance Services</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Hire remote talent for{' '}
              <span className="text-brand-primary">creative and technical work</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-base leading-relaxed text-brand-muted sm:text-[17px]">
              Get digital work done remotely by skilled freelancers—from websites and product design to video edits and operations, with no city limits.
            </p>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  icon: HiOutlineBolt,
                  title: '100% Remote',
                  sub: 'Work from anywhere',
                },
                {
                  icon: HiOutlineShieldCheck,
                  title: 'Verified Profiles',
                  sub: 'Identity status visible',
                },
                {
                  icon: HiOutlineSquare3Stack3D,
                  title: 'Flexible Hiring',
                  sub: 'Packages or custom briefs',
                },
              ].map((perk) => {
                const Icon = perk.icon;
                return (
                  <div key={perk.title} className="flex items-start gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-line bg-white text-brand-primary shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-brand-ink">{perk.title}</p>
                      <p className="text-xs text-brand-muted">{perk.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/services?pillar=digital_freelance"
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-primary px-6 py-2.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-brand-hover"
              >
                Explore Digital Services
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => onRequestDigitalProject?.()}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-brand-line bg-white px-5 py-2.5 text-[15px] font-semibold text-brand-ink transition hover:border-brand-primary/40 hover:bg-brand-accent/40"
              >
                <HiOutlinePencilSquare className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                Post Remote Project
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Grid: 1 Featured Card + Compact 2x2 Cards */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Featured Category Card */}
          <article className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-brand-line bg-slate-900 shadow-sm lg:col-span-5 lg:min-h-[416px]">
            <Link to={`/services/${featuredCategory.slug}`} className="absolute inset-0 block">
              <img
                src={featuredMedia.src}
                srcSet={featuredMedia.srcSet}
                sizes="(max-width: 1024px) 100vw, 40vw"
                width={960}
                height={640}
                loading="lazy"
                decoding="async"
                alt={featuredCategory.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent" />
            </Link>

            <span
              className={`absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${
                featuredCategory.isOperational
                  ? 'bg-emerald-600 text-white'
                  : 'bg-brand-primary text-white'
              }`}
            >
              <HiOutlineStar className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              {featuredCategory.isOperational ? 'Remote active' : 'Featured • Coming soon'}
            </span>

            <div className="relative z-10 m-3.5 mt-auto rounded-xl border border-brand-line bg-white p-4 shadow-[0_12px_28px_rgba(24,24,27,0.16)] sm:m-4 sm:p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-brand-primary">
                  <CategoryIcon iconKey={featuredCategory.iconKey} className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-bold text-brand-ink sm:text-xl">
                    <Link to={`/services/${featuredCategory.slug}`} className="hover:text-brand-primary">
                      {featuredCategory.name}
                    </Link>
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-brand-muted">
                    {featuredCategory.shortDesc}
                  </p>
                </div>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {(featuredCategory.subcategories || []).slice(0, 3).map((sub) => (
                    <span
                      key={sub}
                      className="rounded-md border border-brand-line bg-brand-subtle px-2.5 py-1 text-xs font-medium text-brand-ink"
                    >
                      {sub}
                    </span>
                  ))}
                  {featuredPrice && (
                    <span className="rounded-md bg-brand-accent px-2.5 py-1 text-xs font-semibold text-brand-primary">
                      From {featuredPrice}
                    </span>
                  )}
                </div>

                <Link
                  to={`/services/${featuredCategory.slug}`}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg border border-brand-line bg-white px-3.5 py-1.5 text-sm font-semibold text-brand-ink transition hover:border-brand-primary/50 hover:text-brand-primary"
                >
                  Explore
                  <HiOutlineArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>

          {/* Right 2x2 Compact Category Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {compactCategories.map((cat) => {
              const media = getCategoryMedia(cat);
              const priceText = formatINR(cat.startingPrice);
              const firstPackage = cat.packages?.[0];
              const delivery = cat.deliveryEstimate || firstPackage?.deliveryEstimate;

              return (
                <Link
                  key={cat.slug}
                  to={`/services/${cat.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-brand-line bg-white transition duration-200 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-[0_10px_24px_rgba(24,24,27,0.07)]"
                >
                  <div className="relative h-32 w-full overflow-hidden bg-brand-subtle sm:h-36">
                    <img
                      src={media.src}
                      srcSet={media.srcSet}
                      sizes="(max-width: 640px) 100vw, 28vw"
                      width={960}
                      height={640}
                      loading="lazy"
                      decoding="async"
                      alt={cat.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
                    />
                    <span
                      className={`absolute right-2.5 top-2.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold shadow-sm ${
                        cat.isOperational ? 'bg-white/95 text-brand-success' : 'bg-white/95 text-slate-700'
                      }`}
                    >
                      {cat.isOperational ? 'Remote active' : 'Coming soon'}
                    </span>
                  </div>

                  <div className="flex flex-1 items-center justify-between gap-3 p-4">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-brand-primary">
                        <CategoryIcon iconKey={cat.iconKey} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold leading-snug text-brand-ink transition group-hover:text-brand-primary xl:text-[17px]">
                          {cat.name}
                        </h3>
                        <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-brand-muted">
                          {cat.shortDesc}
                        </p>
                        {(priceText || delivery) && (
                          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-brand-primary">
                            {priceText && <span>From {priceText}</span>}
                            {delivery && (
                              <span className="inline-flex items-center gap-1 text-brand-muted">
                                <HiOutlineClock className="h-3.5 w-3.5" aria-hidden="true" />
                                {delivery}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-line bg-brand-subtle text-brand-ink transition group-hover:border-brand-primary group-hover:bg-brand-primary group-hover:text-white"
                    >
                      <HiOutlineArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Compact Custom Remote Brief Strip */}
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-brand-primary/15 bg-brand-accent/70 p-5 sm:px-7 sm:py-5 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <img
              src="/images/marketplace/hero-digital-pro-640.webp"
              width={640}
              height={427}
              loading="lazy"
              decoding="async"
              alt="Custom remote project workspace"
              className="hidden h-16 w-24 shrink-0 rounded-xl border border-brand-line object-cover sm:block"
            />
            <div>
              <h3 className="font-display text-xl font-extrabold text-brand-ink sm:text-2xl">
                Need something <span className="text-brand-primary">custom?</span>
              </h3>
              <p className="mt-0.5 text-sm text-brand-muted sm:text-[15px]">
                Share your project requirements and receive proposals from verified freelancers.
              </p>
            </div>
          </div>

          <ul className="grid gap-1.5 text-sm font-medium text-brand-ink sm:grid-cols-3 lg:grid-cols-1 lg:gap-1">
            <li className="flex items-center gap-2">
              <HiOutlineCheckCircle className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
              Share scope and budget
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineCheckCircle className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
              Get matched with verified freelancers
            </li>
            <li className="flex items-center gap-2">
              <HiOutlineCheckCircle className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
              Manage communication in one place
            </li>
          </ul>

          <button
            type="button"
            onClick={() => onRequestDigitalProject?.()}
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition hover:bg-brand-hover"
          >
            Post a Remote Project
            <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Dynamic Active Digital Freelancers (shown when backed by database records) */}
        {digitalProviders.length > 0 && (
          <div className="rounded-2xl border border-brand-line bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-muted sm:text-sm">
                Active Digital Specialists
              </p>
              <span className="text-xs font-medium text-brand-muted">Remote verified profiles</span>
            </div>
            <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {digitalProviders.slice(0, 4).map((provider) => (
                <div
                  key={provider._id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-brand-line bg-brand-subtle/60 px-4 py-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-[15px] font-semibold text-brand-ink">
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
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-ink">
                      <HiOutlineStar className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                      {provider.averageRating.toFixed(1)}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
