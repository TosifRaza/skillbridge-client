import { useCallback, useEffect, useState } from 'react';
import { fetchLandingData } from '@/api/marketplaceApi';

export function useMarketplaceData(city, { enabled = true } = {}) {
  const [state, setState] = useState({
    data: null,
    loading: enabled,
    error: null,
  });
  const [reloadNonce, setReloadNonce] = useState(0);

  const reload = useCallback(() => {
    setReloadNonce((n) => n + 1);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    let active = true;

    fetchLandingData(city, { forceRefresh: reloadNonce > 0 })
      .then((data) => {
        if (active) {
          setState({ data, loading: false, error: null });
        }
      })
      .catch((err) => {
        if (active) {
          setState((prev) => ({
            data: prev.data,
            loading: false,
            error: err.response?.data?.message || 'Unable to load marketplace catalog. Please retry.',
          }));
        }
      });

    return () => {
      active = false;
    };
  }, [city, reloadNonce, enabled]);

  return { ...state, reload };
}
