import { Link } from 'react-router-dom';
import BrandLogo from '@/components/ui/BrandLogo';

const PublicFooter = ({ socialLinks = {} }) => {
  const configuredSocials = [
    { key: 'linkedin', label: 'LinkedIn', href: socialLinks.linkedin },
    { key: 'instagram', label: 'Instagram', href: socialLinks.instagram },
    { key: 'x', label: 'X', href: socialLinks.x },
    { key: 'youtube', label: 'YouTube', href: socialLinks.youtube },
  ].filter((item) => item.href && /^https?:\/\//i.test(item.href));

  return (
    <footer className="border-t border-brand-line bg-brand-subtle text-brand-ink">
      <div className="sb-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center">
              <BrandLogo
                markClassName="h-9 w-9"
                wordmarkClassName="text-xl font-extrabold tracking-tight text-brand-ink"
              />
            </Link>
            <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-brand-muted">
              Every problem gets a solution, and every skill gets an opportunity.
            </p>
            <p className="mt-3 text-sm text-brand-muted">
              Local helpers, home professionals, and remote digital freelancers in one unified marketplace.
            </p>
            {configuredSocials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {configuredSocials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="rounded-lg border border-brand-line bg-white px-3 py-1.5 text-xs font-medium text-brand-ink transition hover:border-brand-primary hover:text-brand-primary"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-ink">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-brand-muted">
              <li>
                <Link to="/services?pillar=everyday_help" className="transition hover:text-brand-primary">
                  Everyday Help
                </Link>
              </li>
              <li>
                <Link to="/services?pillar=home_services" className="transition hover:text-brand-primary">
                  Home Services
                </Link>
              </li>
              <li>
                <Link to="/services?pillar=digital_freelance" className="transition hover:text-brand-primary">
                  Digital Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-ink">For Customers</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-brand-muted">
              <li>
                <Link to="/services" className="transition hover:text-brand-primary">
                  Explore Services
                </Link>
              </li>
              <li>
                <Link to="/customer/jobs/post" className="transition hover:text-brand-primary">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="transition hover:text-brand-primary">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/help" className="transition hover:text-brand-primary">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-ink">For Partners</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-brand-muted">
              <li>
                <Link to="/become-provider" className="transition hover:text-brand-primary">
                  Become a Partner
                </Link>
              </li>
              <li>
                <Link to="/safety" className="transition hover:text-brand-primary">
                  Worker Guidelines
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-brand-primary">
                  Partner Support
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-ink">Company &amp; Legal</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-brand-muted">
              <li>
                <Link to="/about" className="transition hover:text-brand-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-brand-primary">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition hover:text-brand-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition hover:text-brand-primary">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/cancellations" className="transition hover:text-brand-primary">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link to="/refunds" className="transition hover:text-brand-primary">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-brand-line pt-6 text-sm text-brand-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SkillBridge Marketplace. All rights reserved.</p>
          <p>Hybrid local &amp; remote service platform • Protected checkout &amp; verified partners</p>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
