import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineChevronDown } from 'react-icons/hi2';

const FAQSection = ({ faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(0);

  if (!faqs.length) return null;

  return (
    <section id="faqs" className="bg-white py-16 lg:py-20">
      <div className="sb-container grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-4">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
            HELP &amp; SUPPORT
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-brand-muted">
            Clear answers about booking local helpers, hiring remote freelancers, partner verification, and payment protections.
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center rounded-lg border border-brand-line bg-brand-subtle px-4 py-2.5 text-sm font-semibold text-brand-ink transition hover:bg-white"
          >
            Need more help? Contact support
          </Link>
        </div>

        <div className="min-w-0 divide-y divide-brand-line rounded-2xl border border-brand-line bg-white lg:col-span-8">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `landing-faq-panel-${idx}`;
            const buttonId = `landing-faq-trigger-${idx}`;
            return (
              <div key={item._id || item.question} className="px-5 sm:px-6">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-brand-ink transition hover:text-brand-primary sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <HiOutlineChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-muted transition-transform ${isOpen ? 'rotate-180 text-brand-primary' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-5 text-[15px] leading-relaxed text-brand-muted"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
