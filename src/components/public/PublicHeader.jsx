import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logoutUser } from '@/store/slices/authSlice';
import BrandLogo from '@/components/ui/BrandLogo';
import LocationSelector from '@/components/public/LocationSelector';
import ServicesMegaMenu from '@/components/public/ServicesMegaMenu';
import { PILLAR_METADATA } from '@/constants/services';
import {
  HiOutlineBars3,
  HiOutlineChevronDown,
  HiOutlineGlobeAlt,
  HiOutlineHomeModern,
  HiOutlineSparkles,
  HiOutlineUserCircle,
  HiOutlineXMark,
} from 'react-icons/hi2';

const getDashboardPath = (role) => {
  if (role === 'admin') return '/admin';
  if (role === 'provider') return '/worker/home';
  return '/customer/home';
};

const getRoleLabel = (role) => {
  if (role === 'admin') return 'Admin Portal';
  if (role === 'provider') return 'Partner Portal';
  return 'Customer Portal';
};

const PublicHeader = ({ marketplaceData }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const pillars = marketplaceData?.pillars || {};
  const supportedLocations = marketplaceData?.supportedLocations || [];

  useEffect(() => {
    if (!megaOpen) return undefined;
    const handleOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMegaOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setMegaOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [megaOpen]);

  const handleJumpToSection = (sectionId, fallbackPath) => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(fallbackPath);
  };

  const handleSignOut = async () => {
    setMobileMenuOpen(false);
    await dispatch(logoutUser());
  };

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-brand-line bg-white/95 backdrop-blur-md">
      <div className="sb-container flex h-[72px] items-center justify-between gap-4">
        {/* Left: Brand & Dynamic Location */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <Link to="/" className="shrink-0" onClick={() => { setMegaOpen(false); setMobileMenuOpen(false); }}>
            <BrandLogo
              markClassName="h-9 w-9 sm:h-10 sm:w-10"
              wordmarkClassName="text-xl font-extrabold tracking-tight text-brand-ink sm:text-2xl"
            />
          </Link>
          <div className="hidden sm:block">
            <LocationSelector supportedLocations={supportedLocations} />
          </div>
        </div>

        {/* Center: Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          <button
            type="button"
            aria-expanded={megaOpen}
            onClick={() => setMegaOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 py-2 text-[15px] font-semibold transition ${
              megaOpen ? 'text-brand-primary' : 'text-brand-ink hover:text-brand-primary'
            }`}
          >
            Explore Services
            <HiOutlineChevronDown
              className={`h-4 w-4 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => handleJumpToSection('how-it-works', '/how-it-works')}
            className="text-[15px] font-medium text-brand-muted transition hover:text-brand-ink"
          >
            How It Works
          </button>

          <button
            type="button"
            onClick={() => handleJumpToSection('custom-job-section', '/customer/jobs/post')}
            className="text-[15px] font-medium text-brand-muted transition hover:text-brand-ink"
          >
            Post a Job
          </button>

          <NavLink
            to="/become-provider"
            className={({ isActive }) =>
              `text-[15px] font-medium transition ${
                isActive ? 'font-semibold text-brand-primary' : 'text-brand-muted hover:text-brand-ink'
              }`
            }
          >
            Become a Partner
          </NavLink>
        </nav>

        {/* Right: Auth / Role-Aware Account Navigation */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {isAuthenticated && user ? (
            <div className="hidden items-center gap-2.5 lg:flex">
              <Link
                to={getDashboardPath(user.role)}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-brand-line bg-brand-subtle px-3.5 py-2 text-sm font-semibold text-brand-ink transition hover:border-brand-primary/40 hover:bg-brand-accent"
              >
                <HiOutlineUserCircle className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                <span>{getRoleLabel(user.role)}</span>
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium text-brand-muted transition hover:bg-brand-subtle hover:text-brand-ink"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2.5 lg:flex">
              <Link
                to="/auth/login"
                className="inline-flex min-h-10 items-center rounded-lg border border-brand-line bg-white px-4 py-2 text-[15px] font-semibold text-brand-ink transition hover:bg-brand-subtle"
              >
                Sign In
              </Link>
              <Link
                to="/auth/register"
                className="inline-flex min-h-10 items-center rounded-lg bg-brand-primary px-4 py-2 text-[15px] font-semibold text-white shadow-sm transition hover:bg-brand-hover"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {!isAuthenticated && (
              <Link
                to="/auth/login"
                className="inline-flex min-h-10 items-center rounded-lg bg-brand-primary px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-hover sm:text-sm"
              >
                Sign In
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-line text-brand-ink transition hover:bg-brand-subtle"
            >
              {mobileMenuOpen ? <HiOutlineXMark className="h-5 w-5" /> : <HiOutlineBars3 className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Sub-bar matching Marketplace Pillar Navigation */}
      <div className="hidden border-t border-brand-line bg-brand-subtle/75 lg:block">
        <div className="sb-container flex h-11 items-center justify-between text-sm">
          <div className="flex items-center gap-7">
            <Link
              to="/services?pillar=everyday_help"
              className="inline-flex items-center gap-1.5 font-medium text-brand-ink transition hover:text-brand-primary"
            >
              <HiOutlineSparkles className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              Everyday help
            </Link>
            <Link
              to="/services?pillar=home_services"
              className="inline-flex items-center gap-1.5 font-medium text-brand-ink transition hover:text-brand-primary"
            >
              <HiOutlineHomeModern className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              Home professionals
            </Link>
            <Link
              to="/services?pillar=digital_freelance"
              className="inline-flex items-center gap-1.5 font-medium text-brand-ink transition hover:text-brand-primary"
            >
              <HiOutlineGlobeAlt className="h-4 w-4 text-brand-primary" aria-hidden="true" />
              Digital &amp; freelance
            </Link>
          </div>
          <p className="text-brand-muted">One marketplace. Local &amp; remote.</p>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      {megaOpen && (
        <ServicesMegaMenu
          pillars={pillars}
          onClose={() => setMegaOpen(false)}
          onPostCustomJob={() => handleJumpToSection('custom-job-section', '/customer/jobs/post')}
        />
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-brand-line bg-white lg:hidden">
          <div className="sb-container max-h-[82vh] space-y-5 overflow-y-auto py-4">
            <div className="sm:hidden">
              <LocationSelector supportedLocations={supportedLocations} />
            </div>

            <div className="grid gap-3">
              {['everyday_help', 'home_services', 'digital_freelance'].map((key) => {
                const meta = PILLAR_METADATA[key];
                const items = pillars[key] || [];
                return (
                  <div key={key} className="rounded-xl border border-brand-line bg-brand-subtle/60 p-3">
                    <Link
                      to={`/services?pillar=${key}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block text-sm font-bold text-brand-ink"
                    >
                      {meta.title}
                    </Link>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {items.map((cat) => (
                        <Link
                          key={cat.slug}
                          to={`/services/${cat.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="rounded-lg border border-brand-line bg-white px-2.5 py-1.5 text-xs font-medium text-brand-ink"
                        >
                          {cat.name}
                          {!cat.isOperational && <span className="ml-1 text-brand-muted">(Soon)</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-1 border-t border-brand-line pt-3">
              <button
                type="button"
                onClick={() => handleJumpToSection('how-it-works', '/how-it-works')}
                className="flex min-h-11 w-full items-center rounded-lg px-2 text-sm font-medium text-brand-ink hover:bg-brand-subtle"
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => handleJumpToSection('custom-job-section', '/customer/jobs/post')}
                className="flex min-h-11 w-full items-center rounded-lg px-2 text-sm font-medium text-brand-ink hover:bg-brand-subtle"
              >
                Post a Job
              </button>
              <Link
                to="/become-provider"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-brand-ink hover:bg-brand-subtle"
              >
                Become a Partner
              </Link>
            </div>

            {isAuthenticated && user ? (
              <div className="flex gap-2.5 border-t border-brand-line pt-3">
                <Link
                  to={getDashboardPath(user.role)}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-brand-primary px-4 text-sm font-semibold text-white"
                >
                  {getRoleLabel(user.role)}
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex min-h-11 items-center justify-center rounded-lg border border-brand-line px-4 text-sm font-semibold text-brand-ink"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex gap-2.5 border-t border-brand-line pt-3">
                <Link
                  to="/auth/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 flex-1 items-center justify-center rounded-lg border border-brand-line text-sm font-semibold text-brand-ink"
                >
                  Sign In
                </Link>
                <Link
                  to="/auth/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 flex-1 items-center justify-center rounded-lg bg-brand-primary text-sm font-semibold text-white"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default PublicHeader;
