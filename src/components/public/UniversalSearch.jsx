import { useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchMarketplace } from '@/api/marketplaceApi';
import CategoryIcon from '@/components/public/CategoryIcon';
import { PILLAR_METADATA, formatINR } from '@/constants/services';
import {
  HiOutlineArrowRight,
  HiOutlineCheckBadge,
  HiOutlineExclamationCircle,
  HiOutlineMagnifyingGlass,
  HiOutlineMapPin,
  HiOutlineXMark,
} from 'react-icons/hi2';

const PILLAR_KEYS = ['everyday_help', 'home_services', 'digital_freelance'];

const UniversalSearch = ({
  city = '',
  onRequestCustomJob,
  placeholder = 'Search services (e.g., clean my house, AC repair, build a website)',
  className = '',
}) => {
  const navigate = useNavigate();
  const listboxId = useId();
  const rootRef = useRef(null);
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const flatItems = results?.categories || [];

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      return undefined;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError('');
      searchMarketplace({ q: trimmed, city }, controller.signal)
        .then((data) => {
          setResults(data);
          setLoading(false);
          setActiveIndex(-1);
        })
        .catch((err) => {
          if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return;
          setError(err.response?.data?.message || 'Could not fetch search suggestions.');
          setLoading(false);
        });
    }, 220);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query, city]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      navigate('/services');
      return;
    }
    if (activeIndex >= 0 && flatItems[activeIndex]) {
      setIsOpen(false);
      navigate(`/services/${flatItems[activeIndex].slug}`);
      return;
    }
    if (flatItems.length === 1) {
      setIsOpen(false);
      navigate(`/services/${flatItems[0].slug}`);
      return;
    }
    setIsOpen(false);
    navigate(`/services?q=${encodeURIComponent(trimmed)}`);
  };

  const handleKeyDown = (event) => {
    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      setIsOpen(true);
      return;
    }
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!flatItems.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? flatItems.length - 1 : prev - 1));
    }
  };

  const handleInputChange = (event) => {
    const nextValue = event.target.value;
    setQuery(nextValue);
    if (!nextValue.trim()) {
      setResults(null);
      setError('');
      setLoading(false);
      setIsOpen(false);
      setActiveIndex(-1);
    } else {
      setIsOpen(true);
    }
  };

  const handleClear = () => {
    setQuery('');
    setResults(null);
    setError('');
    setLoading(false);
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search SkillBridge services"
        className="flex flex-col gap-2 rounded-xl border border-brand-line bg-white p-1.5 shadow-[0_6px_24px_rgba(24,24,27,0.06)] transition focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/15 sm:flex-row sm:items-center"
      >
        <div className="relative flex min-w-0 flex-1 items-center">
          <HiOutlineMagnifyingGlass
            className="pointer-events-none ml-3 h-5 w-5 shrink-0 text-brand-muted"
            aria-hidden="true"
          />
          <input
            type="text"
            role="combobox"
            value={query}
            onChange={handleInputChange}
            onFocus={() => {
              if (query.trim()) setIsOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label="What service do you need help with?"
            aria-autocomplete="list"
            aria-expanded={showDropdown}
            aria-controls={showDropdown ? listboxId : undefined}
            className="w-full bg-transparent py-3 pl-3 pr-8 text-[15px] text-brand-ink placeholder:text-brand-muted focus:outline-none sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search query"
              className="absolute right-2 rounded-md p-1 text-brand-muted hover:bg-brand-subtle hover:text-brand-ink"
            >
              <HiOutlineXMark className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {city && (
          <span className="hidden items-center gap-1.5 border-l border-brand-line px-3.5 text-sm font-medium text-brand-muted md:inline-flex">
            <HiOutlineMapPin className="h-4 w-4 text-brand-primary" aria-hidden="true" />
            {city}
          </span>
        )}

        <button
          type="submit"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand-primary px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-brand-hover"
        >
          Search
        </button>
      </form>

      {showDropdown && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Service search suggestions"
          className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-[420px] overflow-y-auto rounded-xl border border-brand-line bg-white p-3 shadow-[0_20px_48px_rgba(24,24,27,0.14)]"
        >
          {loading && (
            <div className="flex items-center gap-2 px-3 py-4 text-sm text-brand-muted">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-brand-primary border-t-transparent" />
              Searching services and availability...
            </div>
          )}

          {!loading && error && (
            <div className="flex items-center justify-between gap-3 rounded-lg bg-red-50 px-3 py-3 text-xs text-brand-danger">
              <span className="flex items-center gap-2">
                <HiOutlineExclamationCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                {error}
              </span>
              <button
                type="button"
                onClick={() => setQuery((q) => `${q}`)}
                className="font-semibold underline"
              >
                Retry
              </button>
            </div>
          )}

          {!loading && !error && results && flatItems.length === 0 && (
            <div className="space-y-3 px-3 py-4 text-center">
              <p className="text-sm font-medium text-brand-ink">
                No exact service category matched &ldquo;{query.trim()}&rdquo;.
              </p>
              <p className="text-xs text-brand-muted">
                Describe your exact local or remote task and let verified partners send proposals.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onRequestCustomJob?.(query.trim());
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-hover"
              >
                Post &ldquo;{query.trim()}&rdquo; as a custom job
                <HiOutlineArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {!loading && !error && results && flatItems.length > 0 && (
            <div className="space-y-3">
              {(results.pillarOrder?.length ? results.pillarOrder : PILLAR_KEYS).map((pillarKey) => {
                const groupItems = results.grouped?.[pillarKey] || [];
                if (!groupItems.length) return null;
                const pillarMeta = PILLAR_METADATA[pillarKey];

                return (
                  <div key={pillarKey}>
                    <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                      {pillarMeta.title}
                    </p>
                    <ul className="space-y-1">
                      {groupItems.map((item) => {
                        const globalIdx = flatItems.findIndex((c) => c.slug === item.slug);
                        const isHighlighted = globalIdx === activeIndex;
                        const priceText = formatINR(item.startingPrice);

                        return (
                          <li key={item.slug} role="option" aria-selected={isHighlighted}>
                            <button
                              type="button"
                              onClick={() => {
                                setIsOpen(false);
                                navigate(`/services/${item.slug}`);
                              }}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition ${
                                isHighlighted ? 'bg-brand-accent' : 'hover:bg-brand-subtle'
                              }`}
                            >
                              <span className="flex min-w-0 items-center gap-2.5">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-subtle text-brand-primary ring-1 ring-brand-line">
                                  <CategoryIcon iconKey={item.iconKey} className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block truncate text-sm font-semibold text-brand-ink">
                                    {item.name}
                                  </span>
                                  <span className="block truncate text-xs text-brand-muted">
                                    {item.shortDesc}
                                  </span>
                                </span>
                              </span>
                              <span className="shrink-0 text-right text-xs">
                                {item.isOperational ? (
                                  <span className="font-semibold text-brand-success">
                                    {priceText ? `From ${priceText}` : item.availabilityLabel}
                                  </span>
                                ) : (
                                  <span className="rounded bg-slate-100 px-2 py-0.5 font-medium text-brand-muted">
                                    {item.availabilityLabel}
                                  </span>
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}

              {results.providers?.length > 0 && (
                <div className="border-t border-brand-line pt-2">
                  <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                    Matching Partners
                  </p>
                  <ul className="space-y-1">
                    {results.providers.map((provider) => (
                      <li
                        key={provider._id}
                        className="flex items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-xs"
                      >
                        <span className="flex items-center gap-2 font-medium text-brand-ink">
                          <span>{provider.displayName}</span>
                          {provider.isVerified && (
                            <HiOutlineCheckBadge className="h-4 w-4 text-brand-success" title="ID Verified" />
                          )}
                        </span>
                        <span className="truncate text-brand-muted">
                          {provider.skills?.slice(0, 2).join(', ') || 'SkillBridge Partner'}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-brand-line px-2.5 pt-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    navigate(`/services?q=${encodeURIComponent(query.trim())}`);
                  }}
                  className="font-semibold text-brand-primary hover:text-brand-hover"
                >
                  View all results for &ldquo;{query.trim()}&rdquo;
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onRequestCustomJob?.(query.trim());
                  }}
                  className="font-medium text-brand-muted hover:text-brand-ink"
                >
                  Post custom job
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UniversalSearch;
