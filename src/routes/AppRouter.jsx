import { createBrowserRouter, Navigate } from 'react-router-dom';
import NativeNavigationBridge from '@/components/native/NativeNavigationBridge';
import { lazyPage } from '@/routes/lazyPage';

// Layouts
import PublicLayout from '@/components/layout/PublicLayout';
import CustomerRoute from '@/routes/CustomerRoute';
import WorkerRoute from '@/routes/WorkerRoute';
import AdminRoute from '@/routes/AdminRoute';

// Eager HomePage for instant landing LCP
import HomePage from '@/pages/public/HomePage';

const CustomerLayout = lazyPage(() => import('@/components/layout/CustomerLayout'));
const WorkerLayout = lazyPage(() => import('@/components/layout/WorkerLayout'));
const AdminLayout = lazyPage(() => import('@/components/layout/AdminLayout'));

// Public Sub-pages
const ServicesPage = lazyPage(() => import('@/pages/public/ServicesPage'));
const ServiceDetailPage = lazyPage(() => import('@/pages/public/ServiceDetailPage'));
const BecomeProviderPage = lazyPage(() => import('@/pages/public/BecomeProviderPage'));
const HowItWorksPage = lazyPage(() => import('@/pages/public/HowItWorksPage'));
const SafetyPage = lazyPage(() => import('@/pages/public/SafetyPage'));
const PricingPage = lazyPage(() => import('@/pages/public/PricingPage'));
const ContactPage = lazyPage(() => import('@/pages/public/ContactPage'));
const PublicInfoPage = lazyPage(() => import('@/pages/public/PublicInfoPages'));

// Auth Pages
const Login = lazyPage(() => import('@/pages/auth/Login'));
const Register = lazyPage(() => import('@/pages/auth/Register'));

// Customer Portal Pages
const CustomerHome = lazyPage(() => import('@/pages/customer/CustomerHome'));
const CustomerServices = lazyPage(() => import('@/pages/customer/CustomerServices'));
const ViewWorkerProfile = lazyPage(() => import('@/pages/customer/WorkerProfile'));
const CustomerMyJobs = lazyPage(() => import('@/pages/customer/MyJobs'));
const CustomerJobDetail = lazyPage(() => import('@/pages/customer/JobDetail'));
const CustomerProfile = lazyPage(() => import('@/pages/customer/CustomerProfile'));
const CustomerChat = lazyPage(() => import('@/pages/customer/CustomerChat'));
const CustomerWallet = lazyPage(() => import('@/pages/customer/CustomerWallet'));
const PostJob = lazyPage(() => import('@/pages/dashboard/PostJob'));

// Worker Portal Pages
const WorkerHome = lazyPage(() => import('@/pages/worker/WorkerHome'));
const BrowseJobs = lazyPage(() => import('@/pages/worker/BrowseJobs'));
const WorkerJobDetail = lazyPage(() => import('@/pages/worker/WorkerJobDetail'));
const MyContracts = lazyPage(() => import('@/pages/worker/MyContracts'));
const WorkerProfile = lazyPage(() => import('@/pages/worker/WorkerProfile'));
const WorkerWallet = lazyPage(() => import('@/pages/worker/WorkerWallet'));
const WorkerChat = lazyPage(() => import('@/pages/worker/WorkerChat'));

// Admin Portal Pages
const AdminHome = lazyPage(() => import('@/pages/admin/AdminHome'));
const AdminUsers = lazyPage(() => import('@/pages/admin/AdminUsers'));
const AdminJobs = lazyPage(() => import('@/pages/admin/AdminJobs'));
const AdminReports = lazyPage(() => import('@/pages/admin/AdminReports'));
const AdminAnalytics = lazyPage(() => import('@/pages/admin/AdminAnalytics'));
const AdminMarketplace = lazyPage(() => import('@/pages/admin/AdminMarketplace'));

const appRoutes = [
  // PUBLIC
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/services/:slug', element: <ServiceDetailPage /> },
      { path: '/become-provider', element: <BecomeProviderPage /> },
      { path: '/how-it-works', element: <HowItWorksPage /> },
      { path: '/safety', element: <SafetyPage /> },
      { path: '/pricing', element: <PricingPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '/about', element: <PublicInfoPage pageKey="about" /> },
      { path: '/help', element: <PublicInfoPage pageKey="help" /> },
      { path: '/privacy', element: <PublicInfoPage pageKey="privacy" /> },
      { path: '/terms', element: <PublicInfoPage pageKey="terms" /> },
      { path: '/cancellations', element: <PublicInfoPage pageKey="cancellations" /> },
      { path: '/refunds', element: <PublicInfoPage pageKey="refunds" /> },
    ],
  },

  // AUTH
  {
    path: '/auth/login',
    element: (
      <div className="flex min-h-dvh items-center justify-center bg-surface-50 px-4 py-6 dark:bg-surface-900">
        <div className="w-full max-w-md rounded-2xl border border-surface-100 bg-white p-5 shadow-large dark:border-surface-700 dark:bg-surface-800 sm:p-8">
          <Login />
        </div>
      </div>
    ),
  },
  {
    path: '/auth/register',
    element: (
      <div className="flex min-h-dvh items-center justify-center bg-surface-50 px-4 py-6 dark:bg-surface-900">
        <div className="w-full max-w-md rounded-2xl border border-surface-100 bg-white p-5 shadow-large dark:border-surface-700 dark:bg-surface-800 sm:p-8">
          <Register />
        </div>
      </div>
    ),
  },

  // CUSTOMER PORTAL
  {
    element: (
      <CustomerRoute>
        <CustomerLayout />
      </CustomerRoute>
    ),
    children: [
      { path: '/customer/home', element: <CustomerHome /> },
      { path: '/customer/services', element: <CustomerServices /> },
      { path: '/customer/worker/:id', element: <ViewWorkerProfile /> },
      { path: '/customer/jobs', element: <CustomerMyJobs /> },
      { path: '/customer/jobs/post', element: <PostJob /> },
      { path: '/customer/jobs/:id', element: <CustomerJobDetail /> },
      { path: '/customer/profile', element: <CustomerProfile /> },
      { path: '/customer/wallet', element: <CustomerWallet /> },
      { path: '/customer/chat', element: <CustomerChat /> },
    ],
  },

  // WORKER PORTAL
  {
    element: (
      <WorkerRoute>
        <WorkerLayout />
      </WorkerRoute>
    ),
    children: [
      { path: '/worker/home', element: <WorkerHome /> },
      { path: '/worker/jobs', element: <BrowseJobs /> },
      { path: '/worker/jobs/:id', element: <WorkerJobDetail /> },
      { path: '/worker/contracts', element: <MyContracts /> },
      { path: '/worker/wallet', element: <WorkerWallet /> },
      { path: '/worker/profile', element: <WorkerProfile /> },
      { path: '/worker/chat', element: <WorkerChat /> },
    ],
  },

  // ADMIN PORTAL
  {
    element: (
      <AdminRoute>
        <AdminLayout />
      </AdminRoute>
    ),
    children: [
      { path: '/admin', element: <AdminHome /> },
      { path: '/admin/users', element: <AdminUsers /> },
      { path: '/admin/verifications', element: <AdminUsers /> },
      { path: '/admin/jobs', element: <AdminJobs /> },
      { path: '/admin/reports', element: <AdminReports /> },
      { path: '/admin/analytics', element: <AdminAnalytics /> },
      { path: '/admin/marketplace', element: <AdminMarketplace /> },
    ],
  },

  // REDIRECTS
  { path: '/dashboard', element: <Navigate to="/customer/home" replace /> },
  { path: '*', element: <Navigate to="/" replace /> },
];

export const appRouter = createBrowserRouter([
  { element: <NativeNavigationBridge />, children: appRoutes },
]);
