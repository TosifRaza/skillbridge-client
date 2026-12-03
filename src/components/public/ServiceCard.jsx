import { Link } from 'react-router-dom';
import { PILLAR_METADATA, formatINR } from '@/constants/services';
import { HiOutlineArrowRight, HiOutlineClock, HiOutlineStar } from 'react-icons/hi2';

const ServiceCard = ({ service }) => {
  const priceLabel = formatINR(service.startingPrice);
  const pillarMeta = PILLAR_METADATA[service.pillar];
  const hasRating = service.metrics?.averageRating > 0 && service.metrics?.reviewCount > 0;
  const imgSrc = service.imageUrl || '/images/marketplace/everyday-cleaning.webp';
  const imgSrc640 = imgSrc.endsWith('.webp') ? imgSrc.replace(/\.webp$/, '-640.webp') : imgSrc;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(24,24,27,0.08)]">
      <Link to={`/services/${service.slug}`} className="relative block overflow-hidden bg-brand-subtle">
        <img
          src={imgSrc}
          srcSet={`${imgSrc640} 640w, ${imgSrc} 960w`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          width={960}
          height={716}
          loading="lazy"
          decoding="async"
          alt={service.name}
          className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm ${
            service.isOperational && service.availableInSelectedCity
              ? 'bg-white/95 text-brand-success'
              : 'bg-white/95 text-brand-muted'
          }`}
        >
          {service.availabilityLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
          {pillarMeta?.shortLabel || 'Marketplace'}
        </p>

        <h3 className="mt-1 text-xl font-bold text-brand-ink">
          <Link to={`/services/${service.slug}`} className="hover:text-brand-primary">
            {service.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-[15px] text-brand-muted">
          {service.shortDesc}
        </p>

        {(hasRating || service.estimatedDuration) && (
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-brand-muted">
            {hasRating && (
              <span className="inline-flex items-center gap-1 font-semibold text-brand-ink">
                <HiOutlineStar className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                {service.metrics.averageRating.toFixed(1)}
                <span className="font-normal text-brand-muted">({service.metrics.reviewCount})</span>
              </span>
            )}
            {service.estimatedDuration && (
              <span className="inline-flex items-center gap-1">
                <HiOutlineClock className="h-4 w-4 text-brand-muted" aria-hidden="true" />
                {service.estimatedDuration}
              </span>
            )}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-brand-line pt-4">
          <div>
            {priceLabel ? (
              <>
                <span className="block text-xs text-brand-muted">Starting from</span>
                <span className="text-lg font-bold text-brand-ink">{priceLabel}</span>
              </>
            ) : (
              <span className="text-sm font-medium text-brand-muted">
                {service.isOperational ? 'Flexible quotes' : 'Upcoming launch'}
              </span>
            )}
          </div>

          <Link
            to={
              service.isOperational && service.availableInSelectedCity
                ? `/customer/jobs/post?category=${encodeURIComponent(service.jobCategory || service.name)}`
                : `/services/${service.slug}`
            }
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition ${
              service.isOperational && service.availableInSelectedCity
                ? 'bg-brand-primary text-white hover:bg-brand-hover'
                : 'border border-brand-line bg-brand-subtle text-brand-ink hover:bg-white'
            }`}
          >
            {service.isOperational && service.availableInSelectedCity ? 'Book now' : 'Explore'}
            <HiOutlineArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;
