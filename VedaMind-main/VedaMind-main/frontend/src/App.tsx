import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ToastProvider } from './components/Toast';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Features = lazy(() => import('./pages/Features').then(module => ({ default: module.Features })));
const HowItWorks = lazy(() => import('./pages/HowItWorks').then(module => ({ default: module.HowItWorks })));
const Students = lazy(() => import('./pages/Students').then(module => ({ default: module.Students })));
const Mentors = lazy(() => import('./pages/Mentors').then(module => ({ default: module.Mentors })));
const Demo = lazy(() => import('./pages/Demo').then(module => ({ default: module.Demo })));
const DemoShare = lazy(() => import('./pages/DemoShare').then(module => ({ default: module.DemoShare })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-veda-violet"></div>
  </div>
);

export default function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <div className="min-h-screen">
          <Navbar />
          <main>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/features" element={<Features />} />
                <Route path="/how-it-works" element={<HowItWorks />} />
                <Route path="/students" element={<Students />} />
                <Route path="/mentors" element={<Mentors />} />
                <Route path="/demo" element={<Demo />} />
                <Route path="/demo/share" element={<DemoShare />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </ToastProvider>
    </ErrorBoundary>
  );
}
