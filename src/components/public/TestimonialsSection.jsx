import { HiOutlineStar } from 'react-icons/hi2';

const TestimonialsSection = ({ testimonials = [], platformStats = {} }) => {
  const approvedTestimonials = Array.isArray(testimonials) ? testimonials : [];
  const statItems = [
    platformStats.operationalCategories > 0
      ? { label: 'Operational categories', value: platformStats.operationalCategories }
      : null,
    platformStats.supportedCitiesCount > 0
      ? { label: 'Supported cities', value: platformStats.supportedCitiesCount }
      : null,
    platformStats.completedJobs > 0
      ? { label: 'Completed jobs', value: platformStats.completedJobs.toLocaleString('en-IN') }
      : null,
    platformStats.verifiedProviders > 0
      ? { label: 'Verified partners', value: platformStats.verifiedProviders.toLocaleString('en-IN') }
      : null,
  ].filter(Boolean);

  if (approvedTestimonials.length === 0 && statItems.length === 0) {
    return null;
  }

  const gridColsClass =
    statItems.length === 1
      ? 'grid-cols-1 max-w-xs'
      : statItems.length === 2
        ? 'sm:grid-cols-2'
        : statItems.length === 3
          ? 'sm:grid-cols-3'
          : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section id="testimonials" className="border-b border-brand-line bg-white py-16 lg:py-20">
      <div className="sb-container">
        {statItems.length > 0 && (
          <div className={`grid gap-4 ${gridColsClass}`}>
            {statItems.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-brand-line bg-brand-subtle px-5 py-4"
              >
                <p className="font-display text-3xl font-extrabold text-brand-ink sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm font-medium text-brand-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        )}

        {approvedTestimonials.length > 0 && (
          <div className={statItems.length > 0 ? 'mt-12' : ''}>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">
              CUSTOMER STORIES
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-[34px]">
              Verified experiences on SkillBridge
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {approvedTestimonials.map((item, idx) => (
                <article
                  key={item._id || `${item.authorName}-${idx}`}
                  className="flex flex-col justify-between rounded-2xl border border-brand-line bg-brand-subtle/60 p-6"
                >
                  <div>
                    <div className="flex items-center gap-1" aria-label={`Rated ${item.rating} out of 5`}>
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <HiOutlineStar
                          key={starIdx}
                          className={`h-4 w-4 ${
                            starIdx < Number(item.rating || 5)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-brand-ink">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 border-t border-brand-line pt-3 text-xs">
                    <p className="font-bold text-brand-ink">{item.authorName}</p>
                    <p className="text-brand-muted">
                      {[item.roleLabel, item.serviceCategory, item.city].filter(Boolean).join(' • ')}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialsSection;
