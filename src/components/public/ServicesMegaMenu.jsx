import { Link } from 'react-router-dom';
import CategoryIcon from '@/components/public/CategoryIcon';
import { PILLAR_METADATA, formatINR } from '@/constants/services';
import { HiOutlineArrowRight } from 'react-icons/hi2';

const PILLAR_ORDER = ['everyday_help', 'home_services', 'digital_freelance'];

const ServicesMegaMenu = ({ pillars = {}, onClose, onPostCustomJob }) => {
  return (
    <div
      role="region"
      aria-label="Explore all service categories"
      className="absolute left-0 right-0 top-full z-50 border-t border-brand-line bg-white shadow-[0_24px_48px_rgba(24,24,27,0.12)]"
    >
      <div className="sb-container py-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {PILLAR_ORDER.map((pillarKey) => {
            const meta = PILLAR_METADATA[pillarKey];
            const items = pillars[pillarKey] || [];
            const operationalCount = items.filter((item) => item.isOperational).length;

            return (
              <div key={pillarKey} className="rounded-xl border border-brand-line bg-brand-subtle/60 p-4">
                <div className="mb-3 flex items-center justify-between border-b border-brand-line pb-2.5">
                  <div>
                    <p className="text-sm font-bold text-brand-ink">{meta.title}</p>
                    <p className="text-xs text-brand-muted">{meta.badge}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      operationalCount > 0
                        ? 'bg-emerald-50 text-brand-success'
                        : 'bg-slate-200/80 text-slate-700'
                    }`}
                  >
                    {operationalCount > 0 ? `${operationalCount} active` : 'Coming soon'}
                  </span>
                </div>

                <ul className="space-y-1">
                  {items.map((cat) => {
                    const priceLabel = formatINR(cat.startingPrice);
                    return (
                      <li key={cat.slug}>
                        <Link
                          to={`/services/${cat.slug}`}
                          onClick={onClose}
                          className="flex items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-sm transition hover:bg-white"
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-brand-primary ring-1 ring-brand-line">
                              <CategoryIcon iconKey={cat.iconKey} className="h-4 w-4" />
                            </span>
                            <span className="truncate font-medium text-brand-ink">{cat.name}</span>
                          </span>
                          <span className="shrink-0 text-xs font-medium">
                            {cat.isOperational ? (
                              priceLabel ? (
                                <span className="text-brand-primary">From {priceLabel}</span>
                              ) : (
                                <span className="text-brand-success">Available</span>
                              )
                            ) : (
                              <span className="rounded bg-slate-200/70 px-1.5 py-0.5 text-[11px] text-brand-muted">
                                Coming soon
                              </span>
                            )}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-brand-line pt-4 text-sm">
          <p className="text-brand-muted">
            Local categories adjust to your selected city. Digital &amp; freelance categories operate remotely anywhere.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onClose?.();
                onPostCustomJob?.();
              }}
              className="font-semibold text-brand-ink transition hover:text-brand-primary"
            >
              Post a custom requirement
            </button>
            <Link
              to="/services"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 font-semibold text-brand-primary transition hover:text-brand-hover"
            >
              Explore all services
              <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesMegaMenu;
