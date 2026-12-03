import { Link } from 'react-router-dom';
import UniversalSearch from '@/components/public/UniversalSearch';
import {
  HiOutlineArrowRight,
  HiOutlineChatBubbleLeftRight,
  HiOutlineLockClosed,
  HiOutlineShieldCheck,
  HiOutlineStar,
} from 'react-icons/hi2';

const TRUST_STRIP = [
  {
    icon: HiOutlineShieldCheck,
    title: 'Identity verification',
    desc: 'Profile verification status visible before hiring.',
  },
  {
    icon: HiOutlineLockClosed,
    title: 'Protected payments',
    desc: 'Agree on scope & price before settlement.',
  },
  {
    icon: HiOutlineStar,
    title: 'Two-way accountability',
    desc: 'Verified job completion reviews & ratings.',
  },
  {
    icon: HiOutlineChatBubbleLeftRight,
    title: 'Direct communication',
    desc: 'Real-time in-app chat and call support.',
  },
];

const HeroSection = ({
  hero = {},
  promoBanner = {},
  city = '',
  popularTags = [],
  onSelectTag,
  onRequestCustomJob,
}) => {
  const headline = hero.headline || 'Every skill. Every service. One platform.';
  const description =
    hero.description ||
    'Book trusted everyday helpers and home professionals in your city, or work with remote digital specialists—backed by verification, real-time messaging, and protected payments.';
  const eyebrow = hero.eyebrow || 'HYBRID SERVICE MARKETPLACE';
  const tagsToShow = (hero.tags?.length ? hero.tags : popularTags).slice(0, 6);

  return (
    <section className="border-b border-brand-line bg-white">
      {promoBanner?.enabled && promoBanner?.title && (
        <div className="border-b border-brand-line bg-brand-accent/70">
          <div className="sb-container flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs sm:text-sm">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              {promoBanner.badge && (
                <span className="shrink-0 rounded-full bg-brand-primary px-3 py-0.5 text-xs font-semibold text-white">
                  {promoBanner.badge}
                </span>
              )}
              <span className="font-medium text-brand-dark">{promoBanner.title}</span>
            </div>
            {promoBanner.ctaLabel && (
              <a
                href={promoBanner.ctaHref || '#custom-job-section'}
                className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-primary transition hover:text-brand-hover"
              >
                {promoBanner.ctaLabel}
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}

      <div className="sb-container py-6 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 2xl:gap-14">
          {/* Left Side: Value Prop, Universal Search, Popular Chips, CTAs */}
          <div className="min-w-0 lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-brand-primary" aria-hidden="true" />
              {eyebrow}
            </p>

            <h1 className="mt-3.5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-brand-ink sm:text-5xl lg:text-[54px] xl:text-[60px]">
              {headline}
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg xl:text-xl 2xl:max-w-3xl">
              {description}
            </p>

            <div className="mt-6 max-w-2xl 2xl:max-w-3xl">
              <UniversalSearch
                city={city}
                onRequestCustomJob={onRequestCustomJob}
              />

              {tagsToShow.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-brand-muted">Frequently searched:</span>
                  {tagsToShow.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => onSelectTag?.(tag)}
                      className="rounded-lg border border-brand-line bg-brand-subtle px-3 py-1.5 text-sm font-medium text-brand-ink transition hover:border-brand-primary/40 hover:bg-brand-accent hover:text-brand-primary"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href="#explore-services"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-primary px-7 py-3.5 text-[15px] font-semibold text-white shadow-sm transition hover:bg-brand-hover"
              >
                {hero.primaryCtaLabel || 'Explore Services'}
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onRequestCustomJob?.('')}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-brand-line bg-white px-7 py-3.5 text-[15px] font-semibold text-brand-ink transition hover:border-slate-300 hover:bg-brand-subtle"
              >
                {hero.secondaryCtaLabel || 'Post a Job'}
              </button>
            </div>
          </div>

          {/* Right Side: Split Photographic Collage across All 3 Marketplace Pillars */}
          <div className="min-w-0 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="font-semibold text-brand-ink">Three pillars in one marketplace</span>
              <Link to="/services" className="inline-flex items-center gap-1 font-semibold text-brand-primary hover:text-brand-hover">
                View all categories
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {/* Everyday Help Photo */}
              <Link
                to="/services?pillar=everyday_help"
                className="group relative overflow-hidden rounded-2xl border border-brand-line bg-brand-subtle"
              >
                <img
                  src="/images/marketplace/hero-local-help.webp"
                  srcSet="/images/marketplace/hero-local-help-640.webp 640w, /images/marketplace/hero-local-help.webp 960w"
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  width={960}
                  height={716}
                  fetchPriority="high"
                  decoding="async"
                  alt="Everyday home help specialist organizing a bright living space"
                  className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="border-t border-brand-line bg-white px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                    Local • Active
                  </p>
                  <p className="text-base font-bold text-brand-ink">Everyday help</p>
                  <p className="text-sm text-brand-muted">Cleaning, moving &amp; helpers</p>
                </div>
              </Link>

              {/* Home Services Photo */}
              <Link
                to="/services?pillar=home_services"
                className="group relative overflow-hidden rounded-2xl border border-brand-line bg-brand-subtle"
              >
                <img
                  src="/images/marketplace/hero-home-pro.webp"
                  srcSet="/images/marketplace/hero-home-pro-640.webp 640w, /images/marketplace/hero-home-pro.webp 960w"
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  width={960}
                  height={716}
                  fetchPriority="high"
                  decoding="async"
                  alt="Home service technician inspecting an air conditioner unit"
                  className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="border-t border-brand-line bg-white px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                    In-person pros
                  </p>
                  <p className="text-base font-bold text-brand-ink">Home professionals</p>
                  <p className="text-sm text-brand-muted">Electrical, plumbing &amp; repairs</p>
                </div>
              </Link>

              {/* Digital & Freelance Wide Photo */}
              <Link
                to="/services?pillar=digital_freelance"
                className="group col-span-2 grid overflow-hidden rounded-2xl border border-brand-line bg-white sm:grid-cols-12"
              >
                <div className="sm:col-span-7">
                  <img
                    src="/images/marketplace/hero-digital-pro.webp"
                    srcSet="/images/marketplace/hero-digital-pro-640.webp 640w, /images/marketplace/hero-digital-pro.webp 1200w"
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    width={1200}
                    height={669}
                    fetchPriority="high"
                    decoding="async"
                    alt="Digital freelancer and web developer collaborating on a laptop"
                    className="h-44 w-full object-cover transition duration-300 group-hover:scale-[1.02] lg:h-48 2xl:h-52"
                  />
                </div>
                <div className="flex flex-col justify-center bg-brand-accent/65 p-5 sm:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                    Work from anywhere
                  </p>
                  <p className="mt-1 text-lg font-bold text-brand-ink">Digital &amp; freelance</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                    Web development, design, video editing, writing, and virtual assistance—no location required.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Immediate Trust Strip inside First Screen */}
        <div className="mt-9 grid gap-4 border-t border-brand-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STRIP.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-brand-line bg-brand-subtle text-brand-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[15px] font-bold text-brand-ink">{title}</p>
                <p className="mt-0.5 text-sm text-brand-muted">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
