import { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ContactActions from './components/layout/ContactActions';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import LanesPage from './pages/LanesPage';
import LaneDetailPage from './pages/LaneDetailPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticlePage from './pages/ArticlePage';
import NetworkPage from './pages/NetworkPage';
import PlatformPage from './pages/PlatformPage';
import AboutPage from './pages/AboutPage';
import QuotePage from './pages/QuotePage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import NotFoundPage from './pages/NotFoundPage';
import PrivacyPage from './pages/PrivacyPage';
import CookieConsent from './components/layout/CookieConsent';
import Seo from './seo/Seo';
import { getRouteMeta } from './seo/meta';
import { trackPageView } from './utils/analytics';

/** Resets scroll on navigation and reports the new route to analytics. */
function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    trackPageView(pathname, getRouteMeta(pathname).title);
  }, [pathname, hash]);

  return null;
}

/** Everything inside the router — shared by the browser entry and the prerenderer. */
export function AppLayout() {
  return (
    <>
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
          <Route path="/lanes" element={<LanesPage />} />
          <Route path="/lanes/:slug" element={<LaneDetailPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:slug" element={<ArticlePage />} />
          <Route path="/network" element={<NetworkPage />} />
          <Route path="/platform" element={<PlatformPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ContactActionsWithRoute />
      <CookieConsent />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <RouteEffects />
      <AppLayout />
    </Router>
  );
}

/** The wide-viewport action rail appears only on routes dense with data. */
function ContactActionsWithRoute() {
  const { pathname } = useLocation();
  const showRail =
    pathname === '/network' || pathname.startsWith('/services/') || pathname.startsWith('/lanes/');
  return <ContactActions showRail={showRail} />;
}
