import { Link } from 'react-router-dom';
import ServiceCard from '@/components/public/ServiceCard';
import { HiOutlineArrowRight } from 'react-icons/hi2';

const FeaturedServicesSection = ({ services = [], city = '' }) => {
  if (!services || services.length === 0) {
    return null;
  }

  return (
    <section id="popular-services" className="border-b border-brand-line bg-white py-16 lg:py-20">
      <div className="sb-container">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
              POPULAR ON SKILLBRIDGE
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
              Featured services{city ? ` in ${city}` : ''}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-brand-muted sm:text-lg">
              Active categories with transparent pricing, verified availability, and direct booking support.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-primary transition hover:text-brand-hover"
          >
            Browse full catalog
            <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedServicesSection;
