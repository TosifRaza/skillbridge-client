import { Link } from 'react-router-dom';
import {
  HiOutlineArrowRight,
  HiOutlineChatBubbleLeftRight,
  HiOutlineCheckBadge,
  HiOutlineIdentification,
  HiOutlineLifebuoy,
  HiOutlineLockClosed,
  HiOutlineScale,
  HiOutlineStar,
} from 'react-icons/hi2';

const TRUST_PILLARS = [
  {
    icon: HiOutlineIdentification,
    title: 'Government ID verification',
    desc: 'Partners can submit government identification for administrative review before taking on trusted bookings.',
  },
  {
    icon: HiOutlineCheckBadge,
    title: 'Verified worker badges',
    desc: 'Verification badges reflect each partner’s actual admin-reviewed status on their profile—never defaulted or guessed.',
  },
  {
    icon: HiOutlineLockClosed,
    title: 'Protected payment workflows',
    desc: 'Checkout and UPI settlement flows tie payment release to submitted work and explicit customer approval.',
  },
  {
    icon: HiOutlineStar,
    title: 'Two-way accountability & ratings',
    desc: 'Completed contracts enable transparent ratings and reviews tied strictly to real finished jobs.',
  },
  {
    icon: HiOutlineChatBubbleLeftRight,
    title: 'Real-time communication',
    desc: 'Discuss scope, share job photos, and coordinate audio or video calls securely without sharing personal phone numbers.',
  },
  {
    icon: HiOutlineScale,
    title: 'Customer support & dispute resolution',
    desc: 'Built-in issue reporting lets customers or partners escalate contract concerns for administrative resolution.',
  },
];

const TrustAndSafetySection = ({ platformCommissionPercent }) => {
  return (
    <section id="trust-safety" className="border-b border-brand-line bg-white py-16 lg:py-20">
      <div className="sb-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
              TRUST &amp; SAFETY
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Built with practical safeguards on every job
            </h2>
            <p className="mt-2 max-w-2xl text-base text-brand-muted sm:text-lg">
              Clear verification status, contract-linked communication, and structured payout protections help both sides work with confidence.
            </p>
          </div>
          <Link
            to="/safety"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-primary hover:text-brand-hover"
          >
            Read safety standards
            <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TRUST_PILLARS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-brand-line bg-brand-subtle/60 p-6 transition hover:bg-white hover:shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand-line bg-white text-brand-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-brand-ink">{title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-brand-muted">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-line bg-brand-accent/65 px-6 py-4 text-[15px]">
          <div className="flex items-center gap-3">
            <HiOutlineLifebuoy className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden="true" />
            <p className="text-brand-ink">
              <span className="font-semibold">Transparent platform pricing:</span>{' '}
              {typeof platformCommissionPercent === 'number'
                ? `Protected marketplace settlements apply a documented ${platformCommissionPercent}% platform fee.`
                : 'Platform fee terms are documented upfront before contract settlement.'}
            </p>
          </div>
          <Link
            to="/pricing"
            className="font-semibold text-brand-primary transition hover:text-brand-hover"
          >
            View fee breakdown
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrustAndSafetySection;
