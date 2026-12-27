import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import EnquiryDrawer from '../common/EnquiryDrawer.jsx';
import TripQuizModal from '../common/TripQuizModal.jsx';
import WhatsAppButton from '../common/WhatsAppButton.jsx';
import ConnectPopup from '../common/ConnectPopup.jsx';
import HindiDomTranslator from '../common/HindiDomTranslator.jsx';
import { ScrollProgressBar } from '../pahadi/PahadiDecor.jsx';
import { useLenisGsap } from '../../hooks/useLenisGsap.js';

export default function MainLayout({ children }) {
  const { pathname } = useLocation();
  useLenisGsap(!pathname.startsWith('/admin'));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-cream text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-forest focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-cream"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />

      <EnquiryDrawer />
      <TripQuizModal />
      <WhatsAppButton />
      <ConnectPopup />
      <HindiDomTranslator />
    </div>
  );
}
