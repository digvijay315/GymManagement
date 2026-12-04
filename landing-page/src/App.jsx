import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import PanelsPage from './pages/PanelsPage';
import PricingPage from './pages/PricingPage';
import ResourcesPage from './pages/ResourcesPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const [modalMode, setModalMode] = useState(null);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFC] text-slate-900">
      <ScrollToTop />

      {/* Top 6-Menu SaaS Navigation */}
      <Navbar onOpenModal={(mode) => setModalMode(mode)} />

      {/* Routed Page Views */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={<HomePage onOpenModal={(mode) => setModalMode(mode)} />}
            />
            <Route
              path="/features"
              element={
                <FeaturesPage onOpenModal={(mode) => setModalMode(mode)} />
              }
            />
            <Route
              path="/panels"
              element={
                <PanelsPage onOpenModal={(mode) => setModalMode(mode)} />
              }
            />
            <Route
              path="/pricing"
              element={
                <PricingPage onOpenModal={(mode) => setModalMode(mode)} />
              }
            />
            <Route
              path="/resources"
              element={
                <ResourcesPage onOpenModal={(mode) => setModalMode(mode)} />
              }
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="*"
              element={<HomePage onOpenModal={(mode) => setModalMode(mode)} />}
            />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer onOpenModal={(mode) => setModalMode(mode)} />

      {/* Trial / Live Demo / Login Modal */}
      <DemoModal mode={modalMode} onClose={() => setModalMode(null)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
