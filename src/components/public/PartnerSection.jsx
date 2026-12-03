import { Link } from 'react-router-dom';
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineGlobeAlt,
  HiOutlineHomeModern,
  HiOutlineSparkles,
} from 'react-icons/hi2';

const PARTNER_TRACKS = [
  {
    icon: HiOutlineSparkles,
    title: 'Local Helpers',
    desc: 'Pick up flexible house cleaning, moving, gardening, event staffing, and labor jobs near you.',
  },
  {
    icon: HiOutlineHomeModern,
    title: 'Home Professionals',
    desc: 'Grow repeat household clientele for electrical, plumbing, carpentry, painting, and appliance work.',
  },
  {
    icon: HiOutlineGlobeAlt,
    title: 'Digital Freelancers',
    desc: 'Work remotely with clients on web development, design, editing, copywriting, and virtual support.',
  },
];

const PartnerSection = ({ platformCommissionPercent }) => {
  return (
    <section id="become-partner" className="border-b border-brand-line bg-brand-subtle py-16 lg:py-20">
      <div className="sb-container">
        <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-2xl bg-brand-dark p-6 text-white sm:p-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-violet-200 sm:text-sm">
              FOR SERVICE PARTNERS
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Turn your skills into opportunities.
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-violet-100/85 sm:text-lg">
              Join SkillBridge as an everyday local helper, certified home technician, or remote digital specialist. Set up your profile, complete ID verification, and connect directly with customers.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {PARTNER_TRACKS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-xl border border-white/15 bg-white/[0.06] p-4">
                  <Icon className="h-5 w-5 text-violet-200" aria-hidden="true" />
                  <h3 className="mt-2.5 text-base font-bold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-violet-100/80">{desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-violet-100/85">
              <span className="inline-flex items-center gap-1.5">
                <HiOutlineCheckCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                Free partner registration
              </span>
              <span className="inline-flex items-center gap-1.5">
                <HiOutlineCheckCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                Nearby radius discovery (5 / 10 / 20 km) &amp; remote work
              </span>
              {typeof platformCommissionPercent === 'number' && (
                <span className="inline-flex items-center gap-1.5">
                  <HiOutlineCheckCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                  {platformCommissionPercent}% fee only on completed protected settlements
                </span>
              )}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/auth/register?role=provider"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-6 py-3 text-[15px] font-bold text-brand-dark transition hover:bg-brand-accent"
              >
                Become a Partner
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/become-provider"
                className="inline-flex min-h-12 items-center rounded-lg border border-white/25 px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-white/10"
              >
                How onboarding works
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/5">
              <img
                src="/images/marketplace/partner-team.webp"
                srcSet="/images/marketplace/partner-team-640.webp 640w, /images/marketplace/partner-team.webp 1080w"
                sizes="(max-width: 1024px) 100vw, 38vw"
                width={1080}
                height={806}
                loading="lazy"
                decoding="async"
                alt="Three SkillBridge service partners representing home repair, local help, and digital freelancing"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
