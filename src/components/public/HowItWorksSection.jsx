import { Link } from 'react-router-dom';
import {
  HiOutlineArrowRight,
  HiOutlineCheckCircle,
  HiOutlineClipboardDocumentList,
  HiOutlineSquares2X2,
} from 'react-icons/hi2';

const STANDARD_STEPS = [
  {
    step: '01',
    title: 'Choose a service',
    desc: 'Pick an operational local or digital category from the SkillBridge catalog.',
  },
  {
    step: '02',
    title: 'Select a professional',
    desc: 'Review available providers, verification status, skills, and published ratings.',
  },
  {
    step: '03',
    title: 'Confirm requirements & payment',
    desc: 'Set your preferred schedule, location (when in-person), and agreed contract price.',
  },
  {
    step: '04',
    title: 'Receive the service',
    desc: 'Coordinate directly in real-time chat or calls while work is completed.',
  },
  {
    step: '05',
    title: 'Review & complete',
    desc: 'Approve submitted work, settle payment, and publish an honest review.',
  },
];

const CUSTOM_JOB_STEPS = [
  {
    step: '01',
    title: 'Post your requirement',
    desc: 'Describe your task, set a budget and deadline, and attach optional photos.',
  },
  {
    step: '02',
    title: 'Receive applications & quotes',
    desc: 'Interested partners submit proposals with estimated timelines and notes.',
  },
  {
    step: '03',
    title: 'Compare & select a worker',
    desc: 'Evaluate proposals, verification badges, and past reviews side by side.',
  },
  {
    step: '04',
    title: 'Communicate & arrange payment',
    desc: 'Align on deliverables in chat and fund checkout or verified settlement.',
  },
  {
    step: '05',
    title: 'Approve completed work',
    desc: 'Verify completed work before release and close out the contract.',
  },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="border-b border-brand-line bg-brand-subtle py-16 lg:py-20">
      <div className="sb-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
              HOW SKILLBRIDGE WORKS
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Two straightforward ways to hire
            </h2>
            <p className="mt-2 max-w-2xl text-base text-brand-muted sm:text-lg">
              Book an active category directly with a professional or post a custom requirement to compare proposals.
            </p>
          </div>
          <Link
            to="/how-it-works"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-primary hover:text-brand-hover"
          >
            Detailed customer &amp; partner guide
            <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Journey 1: Standard Service Booking */}
          <div className="rounded-2xl border border-brand-line bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-brand-line pb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-accent text-brand-primary">
                <HiOutlineSquares2X2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-brand-ink">Standard service booking</h3>
                <p className="text-sm text-brand-muted">Best for operational catalog categories &amp; direct hires</p>
              </div>
            </div>

            <ol className="mt-5 space-y-4">
              {STANDARD_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-accent text-xs font-bold text-brand-primary">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-base font-bold text-brand-ink">{item.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-brand-muted">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Journey 2: Custom Job Workflow */}
          <div className="rounded-2xl border border-brand-line bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3 border-b border-brand-line pb-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-dark text-white">
                <HiOutlineClipboardDocumentList className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-brand-ink">Custom job workflow</h3>
                <p className="text-sm text-brand-muted">Best for tailored local projects &amp; remote deliverables</p>
              </div>
            </div>

            <ol className="mt-5 space-y-4">
              {CUSTOM_JOB_STEPS.map((item) => (
                <li key={item.step} className="flex items-start gap-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-xs font-bold text-brand-ink ring-1 ring-brand-line">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-base font-bold text-brand-ink">{item.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-brand-muted">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-6 rounded-xl border border-brand-line bg-white px-5 py-4 text-sm text-brand-muted">
          <span className="inline-flex items-center gap-2 font-medium text-brand-ink">
            <HiOutlineCheckCircle className="h-4 w-4 text-brand-success" aria-hidden="true" />
            Both workflows keep communication, status tracking, and work approval inside one contract thread.
          </span>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
