import { useState, useEffect, lazy, Suspense } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import type { ServiceItem } from './components/ServicesSection';
import type { PortfolioItem } from './components/PortfolioSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';

// Sections below the hero load in a separate chunk right after first paint,
// so the top of the page shows up without waiting for all of the site's code.
const ServicesSection = lazy(() => import('./components/ServicesSection').then(m => ({ default: m.ServicesSection })));
const InvitationDemoSection = lazy(() => import('./components/InvitationDemoSection').then(m => ({ default: m.InvitationDemoSection })));
const PortfolioSection = lazy(() => import('./components/PortfolioSection').then(m => ({ default: m.PortfolioSection })));
const ProcessSection = lazy(() => import('./components/ProcessSection').then(m => ({ default: m.ProcessSection })));
const TestimonialsSection = lazy(() => import('./components/TestimonialsSection').then(m => ({ default: m.TestimonialsSection })));
const ContactSection = lazy(() => import('./components/ContactSection').then(m => ({ default: m.ContactSection })));
const FloatingQuickNav = lazy(() => import('./components/FloatingQuickNav').then(m => ({ default: m.FloatingQuickNav })));

// Once the lazy sections are in the page, jump to a #section in the URL (e.g. growio.site/#contact).
function ScrollToHashOnLoad() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return null;
}

// Modals lazy loaded silently in background when triggered
const BookingModal = lazy(() => import('./components/BookingModal').then(m => ({ default: m.BookingModal })));
const CaseStudyModal = lazy(() => import('./components/CaseStudyModal').then(m => ({ default: m.CaseStudyModal })));
const ServiceModal = lazy(() => import('./components/ServiceModal').then(m => ({ default: m.ServiceModal })));

export function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#070514] text-white selection:bg-[#2200EE] selection:text-white font-sans antialiased overflow-x-hidden relative">
        {/* Sticky Scroll Progress Bar at top */}
        <ScrollProgressBar />

        {/* Navigation Bar */}
        <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

        {/* Main Page Content */}
        <main>
          <HeroSection onOpenBooking={() => setIsBookingOpen(true)} />
          <Suspense fallback={<div className="min-h-screen" />}>
            <ServicesSection onSelectService={(service) => setSelectedService(service)} />
            <InvitationDemoSection />
            <PortfolioSection onSelectProject={(project) => setSelectedProject(project)} />
            <ProcessSection />
            <TestimonialsSection />
            <ContactSection onOpenBooking={() => setIsBookingOpen(true)} />
            <ScrollToHashOnLoad />
          </Suspense>
        </main>

        {/* Floating Scroll Action Bar */}
        <Suspense fallback={null}>
          <FloatingQuickNav onOpenBooking={() => setIsBookingOpen(true)} />
        </Suspense>

        {/* Modals */}
        <Suspense fallback={null}>
          {isBookingOpen && (
            <BookingModal
              isOpen={isBookingOpen}
              onClose={() => setIsBookingOpen(false)}
            />
          )}

          {selectedProject && (
            <CaseStudyModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onOpenBooking={() => setIsBookingOpen(true)}
            />
          )}

          {selectedService && (
            <ServiceModal
              service={selectedService}
              onClose={() => setSelectedService(null)}
              onOpenBooking={() => setIsBookingOpen(true)}
            />
          )}
        </Suspense>
      </div>
    </LanguageProvider>
  );
}

export default App;
