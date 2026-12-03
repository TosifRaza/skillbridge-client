import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { createJob } from '@/store/slices/jobSlice';
import { ALL_JOB_CATEGORY_GROUPS } from '@/constants/services';
import {
  HiOutlineArrowRight,
  HiOutlineGlobeAlt,
  HiOutlineMapPin,
  HiOutlinePhoto,
} from 'react-icons/hi2';

export const PENDING_JOB_DRAFT_KEY = 'skillbridge_pending_job_draft';

const getTomorrowDate = () => {
  const dt = new Date();
  dt.setDate(dt.getDate() + 1);
  return dt.toISOString().split('T')[0];
};

const CustomJobSection = ({ prefill = null, city = 'Mumbai' }) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const { loading } = useAppSelector((state) => state.job);

  const [prevPrefillKey, setPrevPrefillKey] = useState(null);
  const [serviceType, setServiceType] = useState('local');
  const [category, setCategory] = useState('House Cleaning');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [deadline, setDeadline] = useState(getTomorrowDate);
  const [address, setAddress] = useState(city || 'Mumbai');
  const [images, setImages] = useState([]);
  const [formError, setFormError] = useState('');
  const [roleNotice, setRoleNotice] = useState('');

  // React 19-safe prop-sync pattern without synchronous setState in useEffect
  const currentPrefillKey = prefill ? `${prefill.key}` : null;
  if (currentPrefillKey && currentPrefillKey !== prevPrefillKey) {
    setPrevPrefillKey(currentPrefillKey);
    if (prefill.serviceType) setServiceType(prefill.serviceType);
    if (prefill.category) setCategory(prefill.category);
    if (prefill.title !== undefined) setTitle(prefill.title);
  }

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files || []);
    if (files.length > 5) {
      setFormError('You can attach up to 5 images.');
      return;
    }
    if (files.some((file) => !file.type.startsWith('image/'))) {
      setFormError('Only image files are supported.');
      return;
    }
    if (files.some((file) => file.size > 5 * 1024 * 1024)) {
      setFormError('Each attached image must be 5 MB or smaller.');
      return;
    }
    setFormError('');
    setImages(files);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setRoleNotice('');

    if (!title.trim() || !description.trim()) {
      setFormError('Please provide both a job title and clear requirements.');
      return;
    }
    if (!budget || Number(budget) <= 0) {
      setFormError('Please enter a budget greater than zero.');
      return;
    }
    if (!deadline) {
      setFormError('Please choose a preferred date or deadline.');
      return;
    }
    if (serviceType === 'local' && !address.trim()) {
      setFormError('Please enter your city or service address for an in-person job.');
      return;
    }

    // Guest flow: preserve all entered values across login/registration
    if (!isAuthenticated || !user) {
      try {
        sessionStorage.setItem(
          PENDING_JOB_DRAFT_KEY,
          JSON.stringify({
            title: title.trim(),
            description: description.trim(),
            category,
            serviceType,
            budget: String(budget),
            deadline,
            address: serviceType === 'digital' ? 'Remote / Online' : address.trim(),
            hadAttachments: images.length > 0,
            savedAt: Date.now(),
          })
        );
      } catch {
        // Ignore storage errors
      }
      navigate('/auth/login', {
        state: {
          from: { pathname: '/customer/jobs/post', search: '?draft=1' },
          reason: 'Sign in or create a customer account to publish your saved job.',
        },
      });
      return;
    }

    if (user.role !== 'customer') {
      setRoleNotice(`You are currently signed in with a ${user.role} account. Posting a custom job requires a Customer account.`);
      return;
    }

    const payload = new FormData();
    payload.append('title', title.trim());
    payload.append('description', description.trim());
    payload.append('category', category);
    payload.append('serviceType', serviceType);
    payload.append('budget', String(budget));
    payload.append('deadline', deadline);
    payload.append('address', serviceType === 'digital' ? 'Remote / Online' : address.trim());
    payload.append('latitude', serviceType === 'digital' ? '0' : '22.5726');
    payload.append('longitude', serviceType === 'digital' ? '0' : '88.3639');
    images.forEach((file) => payload.append('images', file));

    const result = await dispatch(createJob(payload));
    if (createJob.fulfilled.match(result)) {
      const createdId = result.payload?._id;
      navigate(createdId ? `/customer/jobs/${createdId}` : '/customer/jobs');
    } else {
      setFormError(result.payload || 'Unable to submit job right now. Please try again.');
    }
  };

  return (
    <section id="custom-job-section" className="border-b border-brand-line bg-white py-16 lg:py-20">
      <div className="sb-container">
        <div className="grid grid-cols-1 gap-10 overflow-hidden rounded-2xl border border-brand-line bg-brand-subtle p-5 sm:p-10 lg:grid-cols-12">
          {/* Left Side: Conversion Explanation */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary sm:text-sm">
                CUSTOM REQUIREMENTS
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-brand-ink sm:text-4xl">
                Can&apos;t find exactly what you need?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-muted sm:text-lg">
                Describe your local task or remote project in detail. Qualified partners review your requirements and send tailored proposals for your approval.
              </p>

              <ul className="mt-6 space-y-3 text-[15px] text-brand-ink">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
                  <span>Works for both local city tasks and remote digital deliverables.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
                  <span>Set your own budget and preferred completion date.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
                  <span>Not signed in yet? Your entered details stay preserved through sign-in.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 rounded-xl border border-brand-line bg-white p-4 text-sm text-brand-muted">
              <p className="font-semibold text-brand-ink">Already have an account?</p>
              <p className="mt-1">
                Customers publish directly from this form or use the{' '}
                <Link to="/customer/jobs/post" className="font-semibold text-brand-primary hover:underline">
                  step-by-step job wizard
                </Link>
                .
              </p>
            </div>
          </div>

          {/* Right Side: Interactive Custom Job Form */}
          <form
            onSubmit={handleSubmit}
            className="min-w-0 space-y-4 rounded-xl border border-brand-line bg-white p-5 shadow-sm sm:p-6 lg:col-span-7"
          >
            {formError && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-brand-danger">
                {formError}
              </div>
            )}

            {roleNotice && (
              <div role="status" className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                {roleNotice}{' '}
                <Link to="/auth/login" className="font-semibold underline">
                  Switch account
                </Link>
              </div>
            )}

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-brand-muted sm:text-sm">
                Job type
              </span>
              <div className="mt-2 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setServiceType('local')}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-[15px] font-semibold transition ${
                    serviceType === 'local'
                      ? 'border-brand-primary bg-brand-accent text-brand-primary'
                      : 'border-brand-line bg-white text-brand-ink hover:bg-brand-subtle'
                  }`}
                >
                  <HiOutlineMapPin className="h-4 w-4" aria-hidden="true" />
                  Local / In-Person
                </button>
                <button
                  type="button"
                  onClick={() => setServiceType('digital')}
                  className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-[15px] font-semibold transition ${
                    serviceType === 'digital'
                      ? 'border-brand-primary bg-brand-accent text-brand-primary'
                      : 'border-brand-line bg-white text-brand-ink hover:bg-brand-subtle'
                  }`}
                >
                  <HiOutlineGlobeAlt className="h-4 w-4" aria-hidden="true" />
                  Remote / Digital
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="custom-job-category" className="block text-sm font-semibold text-brand-ink">
                  Category
                </label>
                <select
                  id="custom-job-category"
                  value={category}
                  onChange={(event) => {
                    const nextCat = event.target.value;
                    setCategory(nextCat);
                    const matchedGroup = ALL_JOB_CATEGORY_GROUPS.find((g) => g.categories.includes(nextCat));
                    if (matchedGroup) setServiceType(matchedGroup.serviceType);
                  }}
                  className="mt-1.5 w-full rounded-lg border border-brand-line bg-white px-3 py-2.5 text-[15px] text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                >
                  {ALL_JOB_CATEGORY_GROUPS.map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.categories.map((catName) => (
                        <option key={catName} value={catName}>
                          {catName}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="custom-job-title" className="block text-sm font-semibold text-brand-ink">
                  Job title
                </label>
                <input
                  id="custom-job-title"
                  type="text"
                  maxLength={100}
                  required
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g., 2BHK deep cleaning or React landing page"
                  className="mt-1.5 w-full rounded-lg border border-brand-line bg-white px-3 py-2.5 text-[15px] text-brand-ink placeholder:text-brand-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>
            </div>

            <div>
              <label htmlFor="custom-job-description" className="block text-sm font-semibold text-brand-ink">
                Requirements &amp; description
              </label>
              <textarea
                id="custom-job-description"
                rows={3}
                maxLength={2000}
                required
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Share scope, deliverables, preferred timing, or special tools needed..."
                className="mt-1.5 w-full rounded-lg border border-brand-line bg-white px-3 py-2.5 text-[15px] text-brand-ink placeholder:text-brand-muted focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="custom-job-budget" className="block text-sm font-semibold text-brand-ink">
                  Budget (₹)
                </label>
                <input
                  id="custom-job-budget"
                  type="number"
                  min={1}
                  required
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  placeholder="e.g., 1500"
                  className="mt-1.5 w-full rounded-lg border border-brand-line bg-white px-3 py-2.5 text-[15px] text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>

              <div>
                <label htmlFor="custom-job-deadline" className="block text-sm font-semibold text-brand-ink">
                  Preferred date / deadline
                </label>
                <input
                  id="custom-job-deadline"
                  type="date"
                  required
                  value={deadline}
                  onChange={(event) => setDeadline(event.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-brand-line bg-white px-3 py-2.5 text-[15px] text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                />
              </div>

              {serviceType === 'local' ? (
                <div>
                  <label htmlFor="custom-job-address" className="block text-sm font-semibold text-brand-ink">
                    Location / area
                  </label>
                  <input
                    id="custom-job-address"
                    type="text"
                    required
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="Area, city"
                    className="mt-1.5 w-full rounded-lg border border-brand-line bg-white px-3 py-2.5 text-[15px] text-brand-ink focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                  />
                </div>
              ) : (
                <div className="flex flex-col justify-end">
                  <div className="rounded-lg border border-brand-line bg-brand-accent/70 px-3 py-2.5 text-sm font-medium text-brand-dark">
                    Remote delivery — no physical address needed
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-line pt-4">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-brand-line bg-brand-subtle px-3.5 py-2.5 text-sm font-medium text-brand-ink transition hover:bg-white">
                <HiOutlinePhoto className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                <span>{images.length > 0 ? `${images.length} image(s) attached` : 'Attach reference photos (optional)'}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-brand-hover disabled:opacity-60"
              >
                {loading
                  ? 'Publishing...'
                  : isAuthenticated
                    ? 'Submit job requirement'
                    : 'Continue to sign in & post'}
                <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CustomJobSection;
