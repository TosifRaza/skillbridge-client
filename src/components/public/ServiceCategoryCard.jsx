import { Link } from 'react-router-dom';
import CategoryIcon from '@/components/public/CategoryIcon';
import { formatINR } from '@/constants/services';
import { HiOutlineArrowRight } from 'react-icons/hi2';

const ServiceCategoryCard = ({ category, city = '' }) => {
  const priceLabel = formatINR(category.startingPrice);
  const isOperational = Boolean(category.isOperational);
  const availableHere = Boolean(category.availableInSelectedCity);

  let statusText = 'Coming soon';
  let statusClass = 'bg-slate-100 text-slate-700';
  if (isOperational && availableHere) {
    statusText = category.serviceType === 'digital' ? 'Remote' : city ? `Live in ${city}` : 'Available';
    statusClass = 'bg-emerald-50 text-brand-success';
  } else if (category.availabilityStatus === 'unavailable') {
    statusText = 'Unavailable';
    statusClass = 'bg-red-50 text-brand-danger';
  } else if (isOperational && !availableHere) {
    statusText = category.availabilityLabel;
    statusClass = 'bg-amber-50 text-amber-800';
  }

  return (
    <Link
      to={`/services/${category.slug}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-brand-line bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-[0_10px_24px_rgba(24,24,27,0.06)]"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
              isOperational ? 'bg-brand-accent text-brand-primary' : 'bg-brand-subtle text-brand-muted'
            }`}
          >
            <CategoryIcon iconKey={category.iconKey} className="h-5 w-5" />
          </div>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusClass}`}>
            {statusText}
          </span>
        </div>

        <h3 className="mt-3.5 text-[17px] font-bold text-brand-ink transition group-hover:text-brand-primary">
          {category.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-brand-muted">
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
    </Link>
  );
};

export default ServiceCategoryCard;
