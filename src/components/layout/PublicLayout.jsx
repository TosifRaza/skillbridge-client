import { Outlet } from 'react-router-dom';
import { useAppSelector } from '@/store/hooks';
import { useMarketplaceData } from '@/hooks/useMarketplaceData';
import PublicHeader from '@/components/public/PublicHeader';
import PublicFooter from '@/components/public/PublicFooter';

const PublicLayout = () => {
  const { city } = useAppSelector((state) => state.location);
  const marketplaceState = useMarketplaceData(city);

  return (
    <div className="min-h-screen flex flex-col bg-brand-canvas text-brand-ink">
      <PublicHeader marketplaceData={marketplaceState.data} />
      <main id="main-content" className="flex-1">
        <Outlet context={marketplaceState} />
      </main>
      <PublicFooter socialLinks={marketplaceState.data?.socialLinks} />
    </div>
  );
};

export default PublicLayout;
