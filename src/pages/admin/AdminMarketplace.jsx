import { useCallback, useEffect, useState } from 'react';
import {
  addMarketplaceTestimonial,
  deleteMarketplaceTestimonial,
  fetchAdminMarketplaceConfig,
  updateMarketplaceCategory,
  updateMarketplaceFaqs,
  updateMarketplaceSettings,
  updateMarketplaceTestimonial,
} from '@/api/marketplaceApi';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';
import { PILLAR_METADATA } from '@/constants/services';

const AdminMarketplace = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState(null);
  const [newCity, setNewCity] = useState({ city: '', state: '' });
  const [newTestimonial, setNewTestimonial] = useState({
    authorName: '',
    roleLabel: 'Verified Customer',
    city: '',
    serviceCategory: '',
    quote: '',
    rating: 5,
    isApproved: true,
  });

  const [reloadTick, setReloadTick] = useState(0);

  const loadConfig = useCallback(() => {
    setLoading(true);
    setError('');
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    let active = true;
    fetchAdminMarketplaceConfig()
      .then((data) => {
        if (!active) return;
        setCategories(data.categories || []);
        setSettings(data.settings || null);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.response?.data?.message || 'Unable to load marketplace settings.');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadTick]);

  const flashNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 3500);
  };

  const handleCategoryUpdate = async (catId, patch) => {
    setError('');
    try {
      const updated = await updateMarketplaceCategory(catId, patch);
      setCategories((prev) => prev.map((c) => (c._id === catId ? updated : c)));
      flashNotice(`Updated "${updated.name}".`);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update category.');
    }
  };

  const handleSaveSettings = async (event) => {
    event.preventDefault();
    if (!settings) return;
    setSaving(true);
    setError('');
    try {
      const updated = await updateMarketplaceSettings({
        hero: settings.hero,
        promoBanner: settings.promoBanner,
        supportedLocations: settings.supportedLocations,
      });
      setSettings(updated);
      flashNotice('Landing page settings saved.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save marketplace settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddLocation = async () => {
    if (!newCity.city.trim() || !settings) return;
    const nextLocations = [
      ...(settings.supportedLocations || []),
      {
        city: newCity.city.trim(),
        state: newCity.state.trim(),
        isActive: true,
        displayOrder: (settings.supportedLocations?.length || 0) + 1,
      },
    ];
    try {
      const updated = await updateMarketplaceSettings({ supportedLocations: nextLocations });
      setSettings(updated);
      setNewCity({ city: '', state: '' });
      flashNotice('Added supported location.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add location.');
    }
  };

  const handleToggleLocation = async (cityName) => {
    if (!settings) return;
    const nextLocations = settings.supportedLocations.map((loc) =>
      loc.city === cityName ? { ...loc, isActive: !loc.isActive } : loc
    );
    try {
      const updated = await updateMarketplaceSettings({ supportedLocations: nextLocations });
      setSettings(updated);
      flashNotice(`Updated coverage for ${cityName}.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update location.');
    }
  };

  const handleSaveFaqs = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      const updatedFaqs = await updateMarketplaceFaqs(settings.faqs || []);
      setSettings((prev) => ({ ...prev, faqs: updatedFaqs }));
      flashNotice('FAQs updated.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update FAQs.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddTestimonial = async (event) => {
    event.preventDefault();
    if (!newTestimonial.authorName.trim() || !newTestimonial.quote.trim()) return;
    try {
      const updatedList = await addMarketplaceTestimonial(newTestimonial);
      setSettings((prev) => ({ ...prev, testimonials: updatedList }));
      setNewTestimonial({
        authorName: '',
        roleLabel: 'Verified Customer',
        city: '',
        serviceCategory: '',
        quote: '',
        rating: 5,
        isApproved: true,
      });
      flashNotice('Testimonial added.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add testimonial.');
    }
  };

  const handleToggleTestimonial = async (item) => {
    try {
      const updatedList = await updateMarketplaceTestimonial(item._id, { isApproved: !item.isApproved });
      setSettings((prev) => ({ ...prev, testimonials: updatedList }));
      flashNotice('Testimonial status updated.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update testimonial.');
    }
  };

  const handleDeleteTestimonial = async (testimonialId) => {
    try {
      const updatedList = await deleteMarketplaceTestimonial(testimonialId);
      setSettings((prev) => ({ ...prev, testimonials: updatedList }));
      flashNotice('Testimonial removed.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete testimonial.');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-white sm:text-3xl">
            Marketplace &amp; Public Landing Controls
          </h1>
          <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">
            Control category launch availability, featured placement, hero copy, supported cities, FAQs, and approved testimonials.
          </p>
        </div>
        <Button variant="outline" onClick={loadConfig}>
          Refresh
        </Button>
      </div>

      {notice && (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {notice}
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {/* Service Categories & Operational Availability */}
      <Card className="p-6 dark:bg-surface-800">
        <h2 className="text-lg font-bold text-surface-900 dark:text-white">
          Service Pillars &amp; Category Availability ({categories.length})
        </h2>
        <p className="mt-1 text-xs text-surface-500 dark:text-surface-400">
          Set any category to Operational, Coming Soon, or Unavailable and configure starting prices or featured flags.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-surface-200 text-xs uppercase text-surface-500 dark:border-surface-700">
              <tr>
                <th className="py-3 pr-4">Category</th>
                <th className="py-3 pr-4">Pillar</th>
                <th className="py-3 pr-4">Availability</th>
                <th className="py-3 pr-4">Starting Price (₹)</th>
                <th className="py-3 pr-4">Featured</th>
                <th className="py-3">Visible</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-200 dark:divide-surface-700">
              {categories.map((cat) => (
                <tr key={cat._id}>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-surface-900 dark:text-white">{cat.name}</p>
                    <p className="text-xs text-surface-500">{cat.serviceType === 'digital' ? 'Remote' : 'Local'}</p>
                  </td>
                  <td className="py-3 pr-4 text-xs text-surface-600 dark:text-surface-300">
                    {PILLAR_METADATA[cat.pillar]?.shortLabel || cat.pillar}
                  </td>
                  <td className="py-3 pr-4">
                    <select
                      aria-label={`Availability for ${cat.name}`}
                      value={cat.availabilityStatus}
                      onChange={(e) => handleCategoryUpdate(cat._id, { availabilityStatus: e.target.value })}
                      className="rounded-lg border border-surface-200 bg-white px-2.5 py-1.5 text-xs font-medium dark:border-surface-700 dark:bg-surface-900"
                    >
                      <option value="operational">Operational</option>
                      <option value="coming_soon">Coming Soon</option>
                      <option value="unavailable">Unavailable</option>
                    </select>
                  </td>
                  <td className="py-3 pr-4">
                    <input
                      type="number"
                      min={0}
                      aria-label={`Starting price for ${cat.name}`}
                      defaultValue={cat.startingPrice ?? ''}
                      placeholder="Quote"
                      onBlur={(e) => {
                        const raw = e.target.value.trim();
                        const nextPrice = raw === '' ? null : Number(raw);
                        if (nextPrice !== cat.startingPrice) {
                          handleCategoryUpdate(cat._id, { startingPrice: nextPrice });
                        }
                      }}
                      className="w-24 rounded-lg border border-surface-200 bg-white px-2.5 py-1.5 text-xs dark:border-surface-700 dark:bg-surface-900"
                    />
                  </td>
                  <td className="py-3 pr-4">
                    <button
                      type="button"
                      onClick={() => handleCategoryUpdate(cat._id, { isFeatured: !cat.isFeatured })}
                      className="text-xs"
                    >
                      <Badge variant={cat.isFeatured ? 'primary' : 'gray'}>
                        {cat.isFeatured ? 'Featured' : 'Standard'}
                      </Badge>
                    </button>
                  </td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() => handleCategoryUpdate(cat._id, { isActive: !cat.isActive })}
                      className="text-xs"
                    >
                      <Badge variant={cat.isActive ? 'success' : 'danger'}>
                        {cat.isActive ? 'Active' : 'Hidden'}
                      </Badge>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Hero Copy, Promo Banner & Supported Cities */}
      {settings && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 dark:bg-surface-800">
            <h2 className="text-lg font-bold text-surface-900 dark:text-white">Hero Copy &amp; Banner</h2>
            <form onSubmit={handleSaveSettings} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300">Hero Headline</label>
                <input
                  type="text"
                  value={settings.hero?.headline || ''}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, hero: { ...prev.hero, headline: e.target.value } }))
                  }
                  className="mt-1 w-full rounded-lg border border-surface-200 px-3 py-2 text-sm dark:border-surface-700 dark:bg-surface-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300">Hero Description</label>
                <textarea
                  rows={3}
                  value={settings.hero?.description || ''}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, hero: { ...prev.hero, description: e.target.value } }))
                  }
                  className="mt-1 w-full rounded-lg border border-surface-200 px-3 py-2 text-sm dark:border-surface-700 dark:bg-surface-900"
                />
              </div>
              <label className="flex items-center gap-2 text-sm font-medium text-surface-700 dark:text-surface-300">
                <input
                  type="checkbox"
                  checked={Boolean(settings.promoBanner?.enabled)}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      promoBanner: { ...prev.promoBanner, enabled: e.target.checked },
                    }))
                  }
                />
                Show top promotional coverage banner
              </label>
              <div>
                <label className="block text-xs font-semibold text-surface-600 dark:text-surface-300">Banner Title</label>
                <input
                  type="text"
                  value={settings.promoBanner?.title || ''}
                  onChange={(e) =>
                    setSettings((prev) => ({
                      ...prev,
                      promoBanner: { ...prev.promoBanner, title: e.target.value },
                    }))
                  }
                  className="mt-1 w-full rounded-lg border border-surface-200 px-3 py-2 text-sm dark:border-surface-700 dark:bg-surface-900"
                />
              </div>
              <Button type="submit" isLoading={saving}>
                Save Hero &amp; Banner
              </Button>
            </form>
          </Card>

          <Card className="p-6 dark:bg-surface-800">
            <h2 className="text-lg font-bold text-surface-900 dark:text-white">Supported Service Cities</h2>
            <div className="mt-4 space-y-2">
              {(settings.supportedLocations || []).map((loc) => (
                <div
                  key={loc.city}
                  className="flex items-center justify-between rounded-lg border border-surface-200 px-3 py-2 text-sm dark:border-surface-700"
                >
                  <span>
                    <strong className="text-surface-900 dark:text-white">{loc.city}</strong>
                    {loc.state ? <span className="ml-2 text-xs text-surface-500">{loc.state}</span> : null}
                  </span>
                  <button type="button" onClick={() => handleToggleLocation(loc.city)}>
                    <Badge variant={loc.isActive ? 'success' : 'gray'}>
                      {loc.isActive ? 'Active' : 'Paused'}
                    </Badge>
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="City name"
                value={newCity.city}
                onChange={(e) => setNewCity((prev) => ({ ...prev, city: e.target.value }))}
                className="flex-1 rounded-lg border border-surface-200 px-3 py-2 text-sm dark:border-surface-700 dark:bg-surface-900"
              />
              <input
                type="text"
                placeholder="State (optional)"
                value={newCity.state}
                onChange={(e) => setNewCity((prev) => ({ ...prev, state: e.target.value }))}
                className="flex-1 rounded-lg border border-surface-200 px-3 py-2 text-sm dark:border-surface-700 dark:bg-surface-900"
              />
              <Button type="button" onClick={handleAddLocation}>
                Add City
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* FAQs & Testimonials */}
      {settings && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 dark:bg-surface-800">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-surface-900 dark:text-white">
                Homepage FAQs ({settings.faqs?.length || 0})
              </h2>
              <Button size="sm" onClick={handleSaveFaqs} isLoading={saving}>
                Save FAQs
              </Button>
            </div>
            <div className="mt-4 max-h-96 space-y-3 overflow-y-auto pr-1">
              {(settings.faqs || []).map((faq, idx) => (
                <div key={faq._id || idx} className="space-y-2 rounded-lg border border-surface-200 p-3 dark:border-surface-700">
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const next = [...settings.faqs];
                      next[idx] = { ...next[idx], question: e.target.value };
                      setSettings((prev) => ({ ...prev, faqs: next }));
                    }}
                    className="w-full rounded border border-surface-200 px-2.5 py-1.5 text-xs font-semibold dark:border-surface-700 dark:bg-surface-900"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const next = [...settings.faqs];
                      next[idx] = { ...next[idx], answer: e.target.value };
                      setSettings((prev) => ({ ...prev, faqs: next }));
                    }}
                    className="w-full rounded border border-surface-200 px-2.5 py-1.5 text-xs dark:border-surface-700 dark:bg-surface-900"
                  />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 dark:bg-surface-800">
            <h2 className="text-lg font-bold text-surface-900 dark:text-white">
              Approved Testimonials ({settings.testimonials?.length || 0})
            </h2>
            <p className="mt-1 text-xs text-surface-500">
              Only approved testimonials appear on the public landing page.
            </p>

            <form onSubmit={handleAddTestimonial} className="mt-4 space-y-2.5 border-b border-surface-200 pb-4 dark:border-surface-700">
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Author name"
                  value={newTestimonial.authorName}
                  onChange={(e) => setNewTestimonial((p) => ({ ...p, authorName: e.target.value }))}
                  className="rounded-lg border border-surface-200 px-3 py-1.5 text-xs dark:border-surface-700 dark:bg-surface-900"
                  required
                />
                <input
                  type="text"
                  placeholder="City"
                  value={newTestimonial.city}
                  onChange={(e) => setNewTestimonial((p) => ({ ...p, city: e.target.value }))}
                  className="rounded-lg border border-surface-200 px-3 py-1.5 text-xs dark:border-surface-700 dark:bg-surface-900"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Verified customer quote..."
                value={newTestimonial.quote}
                onChange={(e) => setNewTestimonial((p) => ({ ...p, quote: e.target.value }))}
                className="w-full rounded-lg border border-surface-200 px-3 py-1.5 text-xs dark:border-surface-700 dark:bg-surface-900"
                required
              />
              <Button size="sm" type="submit">
                Add Approved Testimonial
              </Button>
            </form>

            <div className="mt-4 space-y-2">
              {(settings.testimonials || []).map((item) => (
                <div key={item._id} className="flex items-start justify-between gap-3 rounded-lg border border-surface-200 p-3 text-xs dark:border-surface-700">
                  <div>
                    <p className="font-semibold text-surface-900 dark:text-white">
                      {item.authorName} {item.city ? `(${item.city})` : ''}
                    </p>
                    <p className="mt-1 text-surface-600 dark:text-surface-300">&ldquo;{item.quote}&rdquo;</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <button type="button" onClick={() => handleToggleTestimonial(item)}>
                      <Badge variant={item.isApproved ? 'success' : 'gray'}>
                        {item.isApproved ? 'Approved' : 'Hidden'}
                      </Badge>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteTestimonial(item._id)}
                      className="text-[11px] font-semibold text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {(!settings.testimonials || settings.testimonials.length === 0) && (
                <p className="text-xs text-surface-500">
                  No testimonials added yet. The testimonials block remains hidden publicly until approved quotes exist.
                </p>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminMarketplace;
