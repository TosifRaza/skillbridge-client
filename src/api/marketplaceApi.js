import axiosInstance from '@/api/axiosInstance';

const LANDING_CACHE_TTL_MS = 30 * 1000;
const landingCache = new Map();
const inFlightLanding = new Map();

export function invalidateMarketplaceCache() {
  landingCache.clear();
  inFlightLanding.clear();
}

export async function fetchLandingData(city = '', { forceRefresh = false } = {}) {
  const key = String(city || '').trim().toLowerCase() || '__default__';
  const now = Date.now();

  if (!forceRefresh) {
    const cached = landingCache.get(key);
    if (cached && now - cached.timestamp < LANDING_CACHE_TTL_MS) {
      return cached.data;
    }
    if (inFlightLanding.has(key)) {
      return inFlightLanding.get(key);
    }
  }

  const req = axiosInstance
    .get('/marketplace/landing', {
      params: city ? { city } : undefined,
    })
    .then(({ data }) => {
      landingCache.set(key, { data: data.data, timestamp: Date.now() });
      return data.data;
    })
    .finally(() => {
      inFlightLanding.delete(key);
    });

  inFlightLanding.set(key, req);
  return req;
}

export async function searchMarketplace({ q = '', city = '', pillar = '', serviceType = '' } = {}, signal) {
  const { data } = await axiosInstance.get('/marketplace/search', {
    params: {
      ...(q ? { q } : {}),
      ...(city ? { city } : {}),
      ...(pillar ? { pillar } : {}),
      ...(serviceType ? { serviceType } : {}),
    },
    signal,
  });
  return data.data;
}

export async function fetchCategoryBySlug(slug, city = '') {
  const { data } = await axiosInstance.get(`/marketplace/categories/${encodeURIComponent(slug)}`, {
    params: city ? { city } : undefined,
  });
  return data.data;
}

// ==================== ADMIN API ====================
export async function fetchAdminMarketplaceConfig() {
  const { data } = await axiosInstance.get('/admin/marketplace');
  return data.data;
}

export async function updateMarketplaceSettings(payload) {
  const { data } = await axiosInstance.patch('/admin/marketplace/settings', payload);
  invalidateMarketplaceCache();
  return data.data;
}

export async function createMarketplaceCategory(payload) {
  const { data } = await axiosInstance.post('/admin/marketplace/categories', payload);
  invalidateMarketplaceCache();
  return data.data;
}

export async function updateMarketplaceCategory(categoryId, payload) {
  const { data } = await axiosInstance.patch(`/admin/marketplace/categories/${categoryId}`, payload);
  invalidateMarketplaceCache();
  return data.data;
}

export async function updateMarketplaceFaqs(faqs) {
  const { data } = await axiosInstance.put('/admin/marketplace/faqs', { faqs });
  invalidateMarketplaceCache();
  return data.data;
}

export async function addMarketplaceTestimonial(payload) {
  const { data } = await axiosInstance.post('/admin/marketplace/testimonials', payload);
  invalidateMarketplaceCache();
  return data.data;
}

export async function updateMarketplaceTestimonial(testimonialId, payload) {
  const { data } = await axiosInstance.patch(`/admin/marketplace/testimonials/${testimonialId}`, payload);
  invalidateMarketplaceCache();
  return data.data;
}

export async function deleteMarketplaceTestimonial(testimonialId) {
  const { data } = await axiosInstance.delete(`/admin/marketplace/testimonials/${testimonialId}`);
  invalidateMarketplaceCache();
  return data.data;
}
