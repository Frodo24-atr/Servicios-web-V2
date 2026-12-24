import React, { Suspense, lazy, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { AppProvider, useApp } from './context/ThemeLanguageContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { siteConfig } from './config/siteConfig';
import {
  ContactServiceOption,
  ContactSpecificServiceOption,
  PortfolioProject,
  ServiceAreaId,
} from './types';
import { getCalculatorPath, getContactPath } from './data/solutions/index';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { ProcessSection } from './components/ProcessSection';
import { ProjectCalculator } from './components/ProjectCalculator';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';

// Code-split multipage views so Home stays fast and lean
const SolutionsHubPage = lazy(() =>
  import('./pages/SolutionsHubPage').then((m) => ({ default: m.SolutionsHubPage }))
);
const CategoryPage = lazy(() =>
  import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const CalculatorPage = lazy(() =>
  import('./pages/CalculatorPage').then((m) => ({ default: m.CalculatorPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[65vh]">
      <div className="animate-pulse space-y-5 max-w-3xl">
        <div className="h-3 w-40 rounded bg-zinc-200 dark:bg-white/[0.08]" />
        <div className="h-10 w-3/4 rounded bg-zinc-200 dark:bg-white/[0.08]" />
        <div className="h-4 w-full rounded bg-zinc-200 dark:bg-white/[0.06]" />
        <div className="h-4 w-5/6 rounded bg-zinc-200 dark:bg-white/[0.06]" />
      </div>
    </div>
  );
}

function VerticeStudioShell() {
  const { lang, t } = useApp();
  const { route, navigate } = useRouter();

  const [selectedServiceArea, setSelectedServiceArea] = useState<ServiceAreaId>('web');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  const [contactService, setContactService] = useState<ContactServiceOption>('undecided');
  const [contactSpecificService, setContactSpecificService] =
    useState<ContactSpecificServiceOption>('unsure');
  const [contactBudget, setContactBudget] = useState<string>('');
  const [contactMessage, setContactMessage] = useState<string>('');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectAreaAndScroll = (area: ServiceAreaId) => {
    setSelectedServiceArea(area);
    scrollToSection('servicios');
  };

  const handleConsultArea = (area: ServiceAreaId) => {
    setContactService(area);
    setContactSpecificService('unsure');
    if (route.page === 'home') {
      scrollToSection('contacto');
    } else {
      navigate(getContactPath(lang, { area }));
    }
  };

  const handleOpenContact = () => {
    if (route.page === 'home') {
      scrollToSection('contacto');
    } else {
      navigate(getContactPath(lang));
    }
  };

  const handleApplyCalculatorEstimate = (budgetString: string, details: string) => {
    setContactService('web');
    setContactSpecificService('unsure');
    setContactBudget(budgetString);
    setContactMessage(details);
    if (route.page === 'home') {
      scrollToSection('contacto');
    } else {
      navigate(getContactPath(lang, { area: 'web' }));
    }
  };

  const handleConsultSimilarProject = (project: PortfolioProject) => {
    setSelectedProject(null);
    setContactService(project.serviceArea);
    setContactSpecificService('unsure');
    const intro =
      lang === 'en'
        ? `I saw "${project.title}" in your portfolio and would like to discuss a tailored solution for my business.`
        : `Vi "${project.title}" en el portfolio y me gustaría conversar sobre una solución a medida para mi negocio.`;
    setContactMessage(intro);
    if (route.page === 'home') {
      scrollToSection('contacto');
    } else {
      navigate(getContactPath(lang, { area: project.serviceArea }));
    }
  };

  const handleClearPrefilledQuote = () => {
    setContactBudget('');
    setContactMessage('');
  };

  const handleEditQuote = () => {
    if (route.page === 'home') {
      scrollToSection('cotizador');
    } else {
      navigate(getCalculatorPath(lang));
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] dark:bg-[#09090b] text-[#111113] dark:text-[#f4f4f5] transition-colors flex flex-col">
      {/* Accessible Skip Link */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#d4af6a] focus:text-[#09090b] focus:font-semibold focus:text-sm"
      >
        {t('skip_to_content')}
      </a>

      <Navbar onOpenContact={handleOpenContact} />

      <main id="contenido-principal" className="flex-1">
        {route.page === 'home' ? (
          <>
            {/* Approved 7-section flow: Inicio -> Servicios -> Portfolio -> Metodología -> Cotizador -> FAQ -> Contacto */}
            <Hero
              onSelectArea={handleSelectAreaAndScroll}
              onOpenContact={handleOpenContact}
            />

            <ServicesSection
              selectedArea={selectedServiceArea}
              onSelectArea={setSelectedServiceArea}
              onConsultArea={handleConsultArea}
              onGoToCalculator={() => scrollToSection('cotizador')}
            />

            <PortfolioSection
              onSelectProject={setSelectedProject}
              onRequestConsultation={handleOpenContact}
            />

            <ProcessSection />

            <ProjectCalculator
              onApplyEstimate={handleApplyCalculatorEstimate}
              onRequestCustomDiagnosis={() => handleConsultArea('systems')}
            />

            <FaqSection />

            <ContactSection
              prefilledService={contactService}
              prefilledSpecificService={contactSpecificService}
              prefilledBudget={contactBudget}
              prefilledMessage={contactMessage}
              onClearPrefilledQuote={handleClearPrefilledQuote}
              onEditQuote={handleEditQuote}
            />
          </>
        ) : (
          <Suspense fallback={<RouteLoadingFallback />}>
            {route.page === 'solutions' && <SolutionsHubPage />}
            {route.page === 'category' && <CategoryPage categoryId={route.categoryId} />}
            {route.page === 'service' && <ServiceDetailPage serviceId={route.serviceId} />}
            {route.page === 'calculator' && (
              <CalculatorPage
                onApplyEstimate={handleApplyCalculatorEstimate}
                onRequestCustomDiagnosis={() => handleConsultArea('systems')}
              />
            )}
            {route.page === 'contact' && (
              <ContactPage
                prefilledService={contactService}
                prefilledSpecificService={contactSpecificService}
                prefilledBudget={contactBudget}
                prefilledMessage={contactMessage}
                onClearPrefilledQuote={handleClearPrefilledQuote}
                onEditQuote={handleEditQuote}
              />
            )}
            {route.page === 'not-found' && <NotFoundPage invalidPathname={route.pathname} />}
          </Suspense>
        )}
      </main>

      <Footer onOpenLegal={(tab) => setLegalTab(tab)} />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onConsultSimilar={handleConsultSimilarProject}
      />

      <LegalModal
        activeTab={legalTab}
        onClose={() => setLegalTab(null)}
        onSwitchTab={(tab) => setLegalTab(tab)}
      />

      {/* Discreet, Voluntary Floating WhatsApp Button (zero animate-ping noise) */}
      <a
        href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('whatsapp_fab_label')}
        className="hidden sm:inline-flex fixed bottom-6 right-6 z-40 items-center justify-center w-12 h-12 rounded-full bg-zinc-950 dark:bg-[#14141a] text-emerald-400 border border-emerald-500/35 hover:border-emerald-400 shadow-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af6a]"
      >
        <MessageSquare className="w-5 h-5" />
      </a>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <RouterProvider>
          <VerticeStudioShell />
        </RouterProvider>
      </AppProvider>
    </MotionConfig>
  );
}
