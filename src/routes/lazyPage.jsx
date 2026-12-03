import { lazy, Suspense } from 'react';

const RouteLoader = (
  <div className="flex min-h-[40vh] items-center justify-center p-8">
    <div
      className="h-8 w-8 animate-spin rounded-full border-2 border-brand-primary border-t-transparent"
      aria-label="Loading page"
    />
  </div>
);

export function lazyPage(loader) {
  const Component = lazy(loader);
  return function LazyRouteWrapper() {
    return (
      <Suspense fallback={RouteLoader}>
        <Component />
      </Suspense>
    );
  };
}
