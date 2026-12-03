import { useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCity, setDetectedLocation, setDetectionState } from '@/store/slices/locationSlice';
import { CITIES, findNearestSupportedCity } from '@/constants/locations';
import { HiOutlineCheck, HiOutlineChevronDown, HiOutlineGlobeAlt, HiOutlineMapPin } from 'react-icons/hi2';

const LocationSelector = ({ supportedLocations = [], compact = false }) => {
  const dispatch = useAppDispatch();
  const { city, detectionStatus, detectionMessage } = useAppSelector((state) => state.location);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const locationItems = supportedLocations.length
    ? supportedLocations
    : CITIES.map((name) => ({ city: name, state: '', isActive: true }));

  useEffect(() => {
    if (!open) return undefined;
    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const handleDetectLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      dispatch(setDetectionState({
        status: 'unsupported',
        message: 'Browser location is unavailable. Please choose a city manually.',
      }));
      return;
    }

    dispatch(setDetectionState({ status: 'detecting', message: 'Detecting your nearest service city...' }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const nearestCity = findNearestSupportedCity(latitude, longitude, locationItems);
        dispatch(setDetectedLocation({
          city: nearestCity,
          coordinates: { lat: latitude, lng: longitude },
          message: `Matched nearest supported city: ${nearestCity}`,
        }));
      },
      (err) => {
        const denied = err?.code === 1;
        dispatch(setDetectionState({
          status: 'denied',
          message: denied
            ? 'Location access was declined. Select a city manually—remote digital services work everywhere.'
            : 'Could not determine your coordinates. Please pick a city manually.',
        }));
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  };

  const handleSelectCity = (cityName) => {
    dispatch(setCity(cityName));
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Selected service city: ${city}. Change location`}
        className={`inline-flex items-center gap-2 rounded-lg border border-brand-line bg-white text-left transition hover:border-slate-300 hover:bg-brand-subtle ${
          compact ? 'min-h-10 px-2.5 py-1.5' : 'min-h-10 px-3 py-1.5'
        }`}
      >
        <HiOutlineMapPin className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
        <span className="min-w-0">
          {!compact && (
            <span className="block text-[11px] font-medium leading-none text-brand-muted">
              Service location
            </span>
          )}
          <span className="block truncate text-sm font-semibold text-brand-ink">
            {city || 'Choose city'}
          </span>
        </span>
        <HiOutlineChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-brand-muted transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose your service city"
          className="absolute left-0 top-[calc(100%+8px)] z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-brand-line bg-white p-3 shadow-lg"
        >
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
              Local coverage cities
            </p>
            <button
              type="button"
              onClick={handleDetectLocation}
              disabled={detectionStatus === 'detecting'}
              className="text-xs font-semibold text-brand-primary transition hover:text-brand-hover disabled:opacity-60"
            >
              {detectionStatus === 'detecting' ? 'Detecting...' : 'Use my location'}
            </button>
          </div>

          {detectionMessage && (
            <p
              className={`mb-2 rounded-lg px-2.5 py-2 text-xs ${
                detectionStatus === 'denied' || detectionStatus === 'unsupported'
                  ? 'bg-amber-50 text-amber-800'
                  : 'bg-brand-accent text-brand-dark'
              }`}
            >
              {detectionMessage}
            </p>
          )}

          <ul role="listbox" aria-label="Supported cities" className="max-h-60 space-y-1 overflow-y-auto">
            {locationItems.map((loc) => {
              const selected = loc.city.toLowerCase() === String(city || '').toLowerCase();
              return (
                <li key={loc.city} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => handleSelectCity(loc.city)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition ${
                      selected
                        ? 'bg-brand-accent font-semibold text-brand-primary'
                        : 'text-brand-ink hover:bg-brand-subtle'
                    }`}
                  >
                    <span>
                      {loc.city}
                      {loc.state ? <span className="ml-1.5 text-xs font-normal text-brand-muted">{loc.state}</span> : null}
                    </span>
                    {selected && <HiOutlineCheck className="h-4 w-4 text-brand-primary" aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-2.5 flex items-start gap-2 rounded-lg border border-brand-line bg-brand-subtle px-2.5 py-2 text-xs text-brand-muted">
            <HiOutlineGlobeAlt className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" aria-hidden="true" />
            <span>Digital &amp; freelance services work remotely regardless of your selected city.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationSelector;
