import { Outlet } from 'react-router';
import { EnquiryProvider } from '../components/forms/EnquiryProvider';
import { Footer } from '../components/layout/Footer';
import { MobileActionBar } from '../components/layout/MobileActionBar';
import { Header } from '../components/navigation/Header';
import { usePageEffects } from '../hooks/usePageEffects';

export const SiteLayout = () => {
  usePageEffects();
  return (
    <EnquiryProvider>
      <a id="top" href="#main" className="sr-only z-50 bg-lime px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none"><Outlet /></main>
      <Footer />
      <MobileActionBar />
    </EnquiryProvider>
  );
};
