import { Link, useOutletContext } from 'react-router-dom';
import {
  HiOutlineArrowRight,
  HiOutlineBriefcase,
  HiOutlineCheckBadge,
  HiOutlineGlobeAlt,
  HiOutlineHomeModern,
  HiOutlineIdentification,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineUserCircle,
} from 'react-icons/hi2';

const ONBOARDING_STEPS = [
  {
    icon: HiOutlineUserCircle,
    title: 'Create Partner Account',
    desc: 'Register with your email as a Service Provider—completely free with no onboarding fee.',
  },
  {
    icon: HiOutlineIdentification,
    title: 'Submit ID Verification',
    desc: 'Submit your government ID for admin verification to earn a Verified badge on your profile.',
  },
  {
    icon: HiOutlineBriefcase,
    title: 'List Your Skills',
    desc: 'Add local service categories, skilled home trades, or remote digital expertise.',
  },
  {
    icon: HiOutlineShieldCheck,
    title: 'Accept Jobs & Get Paid',
    desc: 'Browse open jobs nearby (5 / 10 / 20 km) or remotely, send proposals, and settle securely.',
  },
];

const TRACKS = [
  {
    icon: HiOutlineSparkles,
    title: 'Everyday Local Helpers',
    categories: ['House Cleaning', 'Moving Help', 'Gardening & Landscaping', 'Event Staffing', 'General Labor'],
  },
  {
    icon: HiOutlineHomeModern,
    title: 'Professional Home Technicians',
    categories: ['Electrical Work', 'Plumbing', 'Carpentry', 'Painting', 'Appliance Repair'],
  },
  {
    icon: HiOutlineGlobeAlt,
    title: 'Digital & Freelance Specialists',
    categories: [
      'Web & App Development',
      'Graphic Design',
      'Video & Audio Editing',
      'Content & Copywriting',
      'Data Entry & Virtual Assistance',
    ],
  },
];

const BecomeProviderPage = () => {
  const outletContext = useOutletContext();
  const commissionPercent = outletContext?.data?.platformStats?.platformCommissionPercent ?? 5;

  return (
    <div className="min-h-screen bg-brand-subtle py-12 sm:py-16">
      <div className="sb-container space-y-12">
        {/* Hero */}
        <section className="grid items-center gap-8 rounded-2xl border border-brand-line bg-white p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">
              SKILLBRIDGE PARTNER NETWORK
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-5xl">
              Turn your skills into opportunities.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-brand-muted">
              Whether you offer everyday local help, skilled home maintenance, or remote digital services, SkillBridge connects you directly with verified customers and transparent contracts.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/auth/register?role=provider"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-hover"
              >
                Register as Partner
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex min-h-11 items-center rounded-lg border border-brand-line bg-white px-5 py-3 text-sm font-semibold text-brand-ink transition hover:bg-brand-subtle"
              >
                Platform fee ({commissionPercent}%)
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/images/marketplace/partner-team.webp"
              width={1080}
              height={806}
              alt="SkillBridge local, home-service, and digital partners"
              className="aspect-[4/3] w-full rounded-xl border border-brand-line object-cover"
            />
          </div>
        </section>

        {/* Three Worker Tracks */}
        <section>
          <h2 className="font-display text-2xl font-extrabold text-brand-ink">Who can join SkillBridge</h2>
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {TRACKS.map(({ icon: Icon, title, categories }) => (
              <div key={title} className="rounded-2xl border border-brand-line bg-white p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent text-brand-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-ink">{title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-brand-muted">
                  {categories.map((cat) => (
                    <li key={cat} className="flex items-center gap-2">
                      <HiOutlineCheckBadge className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
                      {cat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Onboarding Steps */}
        <section>
          <h2 className="font-display text-2xl font-extrabold text-brand-ink">How partner onboarding works</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ONBOARDING_STEPS.map(({ icon: Icon, title, desc }, idx) => (
              <div key={title} className="rounded-2xl border border-brand-line bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent text-xs font-bold text-brand-primary">
                    0{idx + 1}
                  </span>
                  <Icon className="h-5 w-5 text-brand-muted" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-bold text-brand-ink">{title}</h3>
                <p className="mt-1.5 text-sm text-brand-muted">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default BecomeProviderPage;
