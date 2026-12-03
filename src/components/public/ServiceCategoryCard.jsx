import { Link } from 'react-router-dom';
import CategoryIcon from '@/components/public/CategoryIcon';
import { formatINR, getCategoryMedia } from '@/constants/services';
import { HiOutlineArrowRight } from 'react-icons/hi2';

const ServiceCategoryCard = ({ category, city = '' }) => {
  const priceLabel = formatINR(category.startingPrice);
  const isOperational = Boolean(category.isOperational);
  const availableHere = Boolean(category.availableInSelectedCity);
  const media = getCategoryMedia(category);

  let statusText = 'Coming soon';
  let statusClass = 'bg-white/95 text-slate-700';
  if (isOperational && availableHere) {
    statusText = category.serviceType === 'digital' ? 'Remote' : city ? `Live in ${city}` : 'Available';
    statusClass = 'bg-white/95 text-brand-success';
  } else if (category.availabilityStatus === 'unavailable') {
    statusText = 'Unavailable';
    statusClass = 'bg-white/95 text-brand-danger';
  } else if (isOperational && !availableHere) {
    statusText = category.availabilityLabel;
    statusClass = 'bg-white/95 text-amber-800';
  }

  return (
    <Link
      to={`/services/${category.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-line bg-white transition duration-200 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-[0_12px_26px_rgba(24,24,27,0.08)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-subtle">
        <img
          src={media.src}
          srcSet={media.srcSet}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
          width={960}
          height={640}
          loading="lazy"
          decoding="async"
          alt={category.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]"
        />
        <span
          className={`absolute right-2.5 top-2.5 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${statusClass}`}
        >
          {statusText}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                isOperational ? 'bg-brand-accent text-brand-primary' : 'bg-brand-subtle text-brand-muted'
              }`}
            >
              <CategoryIcon iconKey={category.iconKey} className="h-4 w-4" />
            </span>
            <h3 className="text-[17px] font-bold leading-snug text-brand-ink transition group-hover:text-brand-primary">
              {category.name}
            </h3>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brand-muted">
            {category.shortDesc}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-line pt-3 text-sm">
          <span className="font-semibold text-brand-ink">
            {priceLabel ? `From ${priceLabel}` : isOperational ? 'Custom quote' : 'Launching soon'}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand-primary group-hover:text-brand-hover">
            {isOperational ? 'View service' : 'Details'}
            <HiOutlineArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ServiceCategoryCard;
