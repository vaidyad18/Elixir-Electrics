import { ViewTransition } from 'react';
import { Outlet, useLocation } from 'react-router';
import { BackToTop } from '../components/common/BackToTop';
import { EnquiryProvider } from '../components/forms/EnquiryProvider';
import { Footer } from '../components/layout/Footer';
import { MobileActionBar } from '../components/layout/MobileActionBar';
import { Header } from '../components/navigation/Header';
import { usePageEffects } from '../hooks/usePageEffects';

export const SiteLayout = () => {
  usePageEffects();
  const { pathname } = useLocation();
  return (
    <EnquiryProvider>
      <a id="top" href="#main" className="sr-only z-50 bg-lime px-5 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
      <Header />
      <ViewTransition key={pathname} default="none" enter="page-in" exit="page-out">
        <main id="main" tabIndex={-1} className="outline-none"><Outlet /></main>
      </ViewTransition>
      <Footer />
      <BackToTop />
      <MobileActionBar />
    </EnquiryProvider>
  );
};
