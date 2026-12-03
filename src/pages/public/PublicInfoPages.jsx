import { Link } from 'react-router-dom';

const INFO_PAGES = {
  about: {
    eyebrow: 'ABOUT SKILLBRIDGE',
    title: 'One marketplace for local help, skilled trades, and digital talent.',
    summary:
      'SkillBridge was built on a straightforward premise: every problem gets a solution, and every skill gets an opportunity.',
    sections: [
      {
        heading: 'Three pillars in one architecture',
        body: 'Customers can hire everyday local help (cleaning, moving, gardening, event staffing, general labor), explore skilled home-service categories, or collaborate remotely with digital specialists without leaving one unified contract workspace.',
      },
      {
        heading: 'Built around verification and transparency',
        body: 'Partners display their actual verification status on their profiles, job scopes and budgets are recorded upfront, and protected settlement workflows connect work completion directly to customer review and payout release.',
      },
    ],
  },
  help: {
    eyebrow: 'HELP CENTER',
    title: 'Customer & Partner Guidance',
    summary: 'Quick answers for booking services, posting custom jobs, and navigating SkillBridge portals.',
    sections: [
      {
        heading: 'Finding & booking a service',
        body: 'Select your service city in the header for local work, or open any Digital & Freelance category for remote work without sharing location. Operational categories can be booked directly through your Customer account.',
      },
      {
        heading: 'Resolving contract issues',
        body: 'Use in-app messaging inside any active job thread to clarify scope or schedule. If a dispute requires intervention, file a formal report from the job workflow so an administrator can review and resolve it.',
      },
    ],
  },
  privacy: {
    eyebrow: 'LEGAL • PRIVACY POLICY',
    title: 'Privacy Policy',
    summary: 'How SkillBridge handles account details, location selection, and communications.',
    sections: [
      {
        heading: 'Account & profile visibility',
        body: 'Private contact details such as email addresses, phone numbers, street addresses, and payout settings are excluded from public marketplace discovery endpoints. Public listings only surface approved non-sensitive display names, skills, city-level coverage, and verified status.',
      },
      {
        heading: 'Optional geolocation',
        body: 'Browser geolocation is strictly optional and used only when requested to match your nearest supported service city. Remote digital services do not require location access.',
      },
    ],
  },
  terms: {
    eyebrow: 'LEGAL • TERMS & CONDITIONS',
    title: 'Terms & Conditions',
    summary: 'Platform guidelines for customers and independent service partners using SkillBridge.',
    sections: [
      {
        heading: 'Marketplace scope & honest representation',
        body: 'Customers must describe task requirements, budgets, and locations accurately. Partners must represent their skills and verification status truthfully and complete accepted contracts in good faith.',
      },
      {
        heading: 'On-platform agreements & communication',
        body: 'All proposals, work completion confirmations, and protected payments should remain recorded within SkillBridge contracts to remain eligible for platform dispute review.',
      },
    ],
  },
  cancellations: {
    eyebrow: 'LEGAL • CANCELLATION POLICY',
    title: 'Cancellation Policy',
    summary: 'Rules governing open jobs, assigned bookings, and schedule changes.',
    sections: [
      {
        heading: 'Open jobs prior to assignment',
        body: 'Customers may edit, close, or delete open job postings before a provider proposal is accepted or a direct hire is finalized.',
      },
      {
        heading: 'Assigned or in-progress bookings',
        body: 'Once a partner is assigned, use contract chat to agree on schedule adjustments or contact SkillBridge Support to handle disputes or cancellations fairly.',
      },
    ],
  },
  refunds: {
    eyebrow: 'LEGAL • REFUND POLICY',
    title: 'Refund Policy',
    summary: 'How protected payments and dispute settlements are processed.',
    sections: [
      {
        heading: 'Work approval before release',
        body: 'Under protected checkout, funds are held until work is submitted and approved by the customer. If an issue is reported before release, administrative review governs settlement or refund handling.',
      },
      {
        heading: 'Direct UPI confirmation workflows',
        body: 'For contracts settled via verified UPI confirmation, both customer payment reference submission and worker receipt confirmation are logged on the job record.',
      },
    ],
  },
};

const PublicInfoPage = ({ pageKey = 'about' }) => {
  const page = INFO_PAGES[pageKey] || INFO_PAGES.about;

  return (
    <div className="min-h-screen bg-brand-subtle py-12 sm:py-16">
      <div className="sb-container">
        <div className="mx-auto max-w-5xl rounded-2xl border border-brand-line bg-white p-6 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">
            {page.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
            {page.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-brand-muted">{page.summary}</p>

          <div className="mt-8 space-y-6 border-t border-brand-line pt-6">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold text-brand-ink">{section.heading}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">{section.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-brand-line pt-6">
            <Link
              to="/services"
              className="inline-flex min-h-10 items-center rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
            >
              Explore Services
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-10 items-center rounded-lg border border-brand-line bg-white px-4 py-2 text-sm font-semibold text-brand-ink transition hover:bg-brand-subtle"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicInfoPage;
