import { HiOutlineArrowPath, HiOutlineExclamationTriangle, HiOutlineMagnifyingGlass } from 'react-icons/hi2';

export const LoadingSkeleton = ({ rows = 3, columns = 5 }) => (
  <div className="space-y-8" aria-busy="true" aria-label="Loading marketplace content">
    {Array.from({ length: rows }).map((_, rowIdx) => (
      <div key={rowIdx} className="space-y-4">
        <div className="h-6 w-52 animate-pulse rounded-lg bg-slate-200" />
        <div className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-${columns}`}>
          {Array.from({ length: columns }).map((__, colIdx) => (
            <div key={colIdx} className="rounded-xl border border-brand-line bg-white p-4">
              <div className="mb-3 h-28 w-full animate-pulse rounded-lg bg-slate-100" />
              <div className="h-4 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="mt-2 h-3 w-full animate-pulse rounded bg-slate-100" />
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export const EmptyState = ({
  title = 'No matching services found',
  description = 'Try another search keyword or describe your exact requirement as a custom job.',
  actionLabel,
  onAction,
}) => (
  <div className="rounded-xl border border-brand-line bg-brand-subtle px-6 py-10 text-center">
    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-primary shadow-sm ring-1 ring-brand-line">
      <HiOutlineMagnifyingGlass className="h-6 w-6" aria-hidden="true" />
    </div>
    <h3 className="text-base font-semibold text-brand-ink">{title}</h3>
    <p className="mx-auto mt-1.5 max-w-md text-sm text-brand-muted">{description}</p>
    {actionLabel && onAction && (
      <button
        type="button"
        onClick={onAction}
        className="mt-4 inline-flex min-h-10 items-center justify-center rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-hover"
      >
        {actionLabel}
      </button>
    )}
  </div>
);

export const ErrorState = ({
  title = 'Unable to load services right now',
  description = 'Check your connection or refresh to load live marketplace availability.',
  onRetry,
}) => (
  <div role="alert" className="rounded-xl border border-red-200 bg-red-50/70 px-6 py-8 text-center">
    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-danger ring-1 ring-red-200">
      <HiOutlineExclamationTriangle className="h-5 w-5" aria-hidden="true" />
    </div>
    <h3 className="text-base font-semibold text-brand-ink">{title}</h3>
    <p className="mx-auto mt-1 max-w-md text-sm text-brand-muted">{description}</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg border border-brand-line bg-white px-4 py-2 text-sm font-semibold text-brand-ink transition hover:bg-brand-subtle"
      >
        <HiOutlineArrowPath className="h-4 w-4" aria-hidden="true" />
        Try again
      </button>
    )}
  </div>
);
