import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { AppProvider, useApp } from './context/ThemeLanguageContext';
import { siteConfig } from './config/siteConfig';
import { ContactServiceOption, PortfolioProject, ServiceAreaId } from './types';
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

function VerticeStudioShell() {
  const { lang, t } = useApp();

  const [selectedServiceArea, setSelectedServiceArea] = useState<ServiceAreaId>('web');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [legalTab, setLegalTab] = useState<'privacy' | 'terms' | null>(null);

  const [contactService, setContactService] = useState<ContactServiceOption>('undecided');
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
    scrollToSection('contacto');
  };

  const handleOpenContact = () => {
    scrollToSection('contacto');
  };

  const handleApplyCalculatorEstimate = (budgetString: string, details: string) => {
    setContactService('web');
    setContactBudget(budgetString);
    setContactMessage(details);
    scrollToSection('contacto');
  };

  const handleConsultSimilarProject = (project: PortfolioProject) => {
    setSelectedProject(null);
    setContactService(project.serviceArea);
    const intro =
      lang === 'en'
        ? `I saw "${project.title}" in your portfolio and would like to discuss a tailored solution for my business.`
        : `Vi "${project.title}" en el portfolio y me gustaría conversar sobre una solución a medida para mi negocio.`;
    setContactMessage(intro);
    scrollToSection('contacto');
  };

  const handleClearPrefilledQuote = () => {
    setContactBudget('');
    setContactMessage('');
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] dark:bg-[#09090b] text-[#111113] dark:text-[#f4f4f5] transition-colors">
      {/* Accessible Skip Link */}
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#d4af6a] focus:text-[#09090b] focus:font-semibold focus:text-sm"
      >
        {t('skip_to_content')}
      </a>

      <Navbar onOpenContact={handleOpenContact} />

      {/* Approved 7-section flow: Inicio -> Servicios -> Portfolio -> Metodología -> Cotizador -> FAQ -> Contacto */}
      <main id="contenido-principal">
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
          prefilledBudget={contactBudget}
          prefilledMessage={contactMessage}
          onClearPrefilledQuote={handleClearPrefilledQuote}
          onEditQuote={() => scrollToSection('cotizador')}
        />
      </main>

      <Footer
        onSelectArea={handleSelectAreaAndScroll}
        onOpenLegal={(tab) => setLegalTab(tab)}
      />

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
        <VerticeStudioShell />
      </AppProvider>
    </MotionConfig>
  );
}
