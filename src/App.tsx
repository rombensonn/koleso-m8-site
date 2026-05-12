import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { routes } from './data/business';
import { applyNonBreakingPrepositions } from './utils/typography';

const HomePage = lazy(() => import('./pages/HomePage'));
const TireServicePage = lazy(() => import('./pages/TireServicePage'));
const AutoServicePage = lazy(() => import('./pages/AutoServicePage'));
const OilChangePage = lazy(() => import('./pages/OilChangePage'));
const BodyRepairPage = lazy(() => import('./pages/BodyRepairPage'));
const WheelAlignmentPage = lazy(() => import('./pages/WheelAlignmentPage'));
const TireStoragePage = lazy(() => import('./pages/TireStoragePage'));
const ContactsPage = lazy(() => import('./pages/ContactsPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const ThanksPage = lazy(() => import('./pages/ThanksPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function TypographyRules() {
  const location = useLocation();

  useEffect(() => {
    const root = document.getElementById('root') ?? document.body;
    const run = () => applyNonBreakingPrepositions(root);
    const frame = window.requestAnimationFrame(() => window.requestAnimationFrame(run));
    const timers = [120, 360, 900].map((delay) => window.setTimeout(run, delay));

    return () => {
      window.cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [location.pathname, location.hash]);

  return null;
}

export default function App() {
  return (
    <Suspense fallback={<div className="container">Загружаем страницу...</div>}>
      <ScrollToTop />
      <TypographyRules />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={routes.home} element={<HomePage />} />
          <Route path={routes.tire} element={<TireServicePage />} />
          <Route path={routes.service} element={<AutoServicePage />} />
          <Route path={routes.oil} element={<OilChangePage />} />
          <Route path={routes.body} element={<BodyRepairPage />} />
          <Route path={routes.alignment} element={<WheelAlignmentPage />} />
          <Route path={routes.storage} element={<TireStoragePage />} />
          <Route path={routes.contacts} element={<ContactsPage />} />
          <Route path={routes.privacy} element={<PrivacyPage />} />
          <Route path={routes.thanks} element={<ThanksPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
