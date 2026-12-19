import { AnimatePresence } from 'motion/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout.jsx';
import PageTransition from './components/animations/PageTransition.jsx';

import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import RegionPage from './pages/RegionPage.jsx';
import DestinationsPage from './pages/DestinationsPage.jsx';
import DestinationDetailPage from './pages/DestinationDetailPage.jsx';
import StaysPage from './pages/StaysPage.jsx';
import StayDetailPage from './pages/StayDetailPage.jsx';
import ToursPage from './pages/ToursPage.jsx';
import TourDetailPage from './pages/TourDetailPage.jsx';
import ExperiencesPage from './pages/ExperiencesPage.jsx';
import ExperienceHubPage from './pages/ExperienceHubPage.jsx';
import FoodPage from './pages/FoodPage.jsx';
import TreksPage from './pages/TreksPage.jsx';
import TestimonialsPage from './pages/TestimonialsPage.jsx';
import FaqsPage from './pages/FaqsPage.jsx';
import WorkationPage from './pages/WorkationPage.jsx';
import SegmentLandingPage from './pages/SegmentLandingPage.jsx';
import TravelGuidePage from './pages/TravelGuidePage.jsx';
import TravelGuideDetailPage from './pages/TravelGuideDetailPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import LegalPage from './pages/LegalPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  const location = useLocation();

  return (
    <MainLayout>
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/region" element={<RegionPage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
            <Route path="/stays" element={<StaysPage />} />
            <Route path="/stays/:slug" element={<StayDetailPage />} />
            <Route path="/tours" element={<ToursPage />} />
            <Route path="/tours/:slug" element={<TourDetailPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/experiences/religious" element={<ExperienceHubPage variant="religious" />} />
            <Route path="/experiences/adventure" element={<ExperienceHubPage variant="adventure" />} />
            <Route path="/experiences/heritage" element={<ExperienceHubPage variant="heritage" />} />
            <Route path="/wfh-stays" element={<WorkationPage />} />
            <Route path="/food" element={<FoodPage />} />
            <Route path="/treks" element={<TreksPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/faqs" element={<FaqsPage />} />
            <Route path="/workation" element={<WorkationPage />} />
            <Route path="/solo-travel" element={<SegmentLandingPage variant="solo" />} />
            <Route path="/women-only-trips" element={<SegmentLandingPage variant="women" />} />
            <Route path="/family-trips" element={<SegmentLandingPage variant="family" />} />
            <Route path="/travel-guide" element={<TravelGuidePage />} />
            <Route path="/travel-guide/:slug" element={<TravelGuideDetailPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />
            <Route path="/cancellation-policy" element={<LegalPage type="cancellation" />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </MainLayout>
  );
}
