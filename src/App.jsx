import { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ContactActions from './components/layout/ContactActions';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import NetworkPage from './pages/NetworkPage';
import PlatformPage from './pages/PlatformPage';
import AboutPage from './pages/AboutPage';
import QuotePage from './pages/QuotePage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import NotFoundPage from './pages/NotFoundPage';
import Seo from './seo/Seo';

/** Resets scroll on navigation; head tags are owned by the Seo component. */
function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <Router>
      <RouteEffects />
      <Seo />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/network" element={<NetworkPage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ContactActionsWithRoute />
    </Router>
  );
}

/** The wide-viewport action rail appears only on routes dense with data. */
function ContactActionsWithRoute() {
  const { pathname } = useLocation();
  const showRail = pathname === '/network' || pathname.startsWith('/services/');
  return <ContactActions showRail={showRail} />;
}
