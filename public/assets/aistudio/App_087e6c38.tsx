/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ThemeLanguageProvider, useApp } from './context/ThemeLanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveMarquee } from './components/InteractiveMarquee';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectCalculator } from './components/ProjectCalculator';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { PortfolioProject, ServiceTierId } from './types';
import { MessageSquare } from 'lucide-react';
import { triggerQuotePopConfetti } from './utils/confetti';

function AppContent() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [selectedServiceTier, setSelectedServiceTier] = useState<ServiceTierId>('basic');
  const [portfolioFilter, setPortfolioFilter] = useState<string>('all');
  const [contactService, setContactService] = useState<ServiceTierId | 'undecided'>('undecided');
  const [contactMessage, setContactMessage] = useState<string>('');
  const [contactBudget, setContactBudget] = useState<string>('');
  const { lang, t } = useApp();

  const scrollToContact = (
    service: ServiceTierId | 'undecided' = 'undecided',
    message: string = '',
    budget: string = ''
  ) => {
    triggerQuotePopConfetti();
    setContactService(service);
    if (message) {
      setContactMessage(message);
      setContactBudget(budget);
    } else if (budget) {
      setContactBudget(budget);
    }

    const contactElement = document.getElementById('contacto');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceFromHero = (serviceId: ServiceTierId) => {
    setSelectedServiceTier(serviceId);
    const servicesElement = document.getElementById('servicios');
    if (servicesElement) {
      servicesElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyEstimateFromCalculator = (
    service: ServiceTierId,
    budgetString: string,
    details: string
  ) => {
    scrollToContact(service, details, budgetString);
  };

  const handleClearContactQuote = () => {
    setContactBudget('');
    setContactMessage('');
    setContactService('undecided');
  };

  const handleEditQuoteInCalculator = () => {
    const calcElement = document.getElementById('cotizador');
    if (calcElement) {
      calcElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExplorePortfolioCategory = (categoryId: ServiceTierId) => {
    setPortfolioFilter(categoryId);
    const portfolioElement = document.getElementById('portfolio');
    if (portfolioElement) {
      portfolioElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getServiceRequestMessage = (serviceId: ServiceTierId) => {
    if (lang === 'en') {
      const name =
        serviceId === 'basic'
          ? 'Basic Web (One-Page)'
          : serviceId === 'multipage'
          ? 'Corporate Multi-Page Web'
          : 'Custom E-Commerce Systems';
      return `Hello, I am interested in inquiring about the ${name} package. Please contact me with more information.`;
    }
    const name =
      serviceId === 'basic'
        ? 'Web Básica (Una Página)'
        : serviceId === 'multipage'
        ? 'Web Multi-Página Corporativa'
        : 'Sistemas de Comercio Electrónico Personalizados';
    return `Hola, estoy interesado en contratar el servicio de ${name}. Por favor contáctenme con más detalles.`;
  };

  const getFloatingWaMessage = () => {
    return lang === 'en'
      ? 'Hi Vértice Studio, I would like to inquire about a custom website'
      : 'Hola Vértice Studio, quisiera consultar por una web';
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] dark:bg-[#070709] text-stone-900 dark:text-neutral-100 flex flex-col font-sans selection:bg-amber-400 selection:text-neutral-950 transition-colors">
      {/* Smoked-Crystal Floating Navigation with Active Section Spy */}
      <Navbar onOpenContact={() => scrollToContact('undecided')} />

      {/* Main Content Sections */}
      <main className="flex-1 pt-19">
        {/* Hero Section with Interactive 3D Architecture Preview */}
        <Hero
          onSelectService={handleSelectServiceFromHero}
          onOpenContact={() => scrollToContact('undecided')}
        />

        {/* Interactive Kinetic Boutique Marquee */}
        <InteractiveMarquee />

        {/* Core Services Section */}
        <ServicesSection
          selectedServiceId={selectedServiceTier}
          onTabChange={setSelectedServiceTier}
          onSelectServiceForContact={(serviceId) =>
            scrollToContact(serviceId, getServiceRequestMessage(serviceId))
          }
          onExplorePortfolioCategory={handleExplorePortfolioCategory}
        />

        {/* Immersive Portfolio Showcase */}
        <PortfolioSection
          initialFilter={portfolioFilter}
          onSelectProject={(project) => setSelectedProject(project)}
          onRequestQuoteForCategory={(category) =>
            scrollToContact(
              category as ServiceTierId,
              lang === 'en'
                ? `Hi, I saw your portfolio work and I would like to build a similar website for my company.`
                : `Hola, vi su proyecto de portfolio y quisiera desarrollar una web similar para mi negocio.`
            )
          }
        />

        {/* Interactive Live Budget & Requirement Calculator */}
        <ProjectCalculator onApplyEstimate={handleApplyEstimateFromCalculator} />

        {/* Interactive 4-Step Methodology */}
        <ProcessSection />

        {/* Dedicated Contact Section */}
        <ContactSection
          prefilledService={contactService}
          prefilledMessage={contactMessage}
          prefilledBudget={contactBudget}
          onClearPrefilledQuote={handleClearContactQuote}
          onEditQuote={handleEditQuoteInCalculator}
        />

        {/* Clarifying FAQs */}
        <FaqSection />
      </main>

      {/* Architectural Obsidian Footer */}
      <Footer onSelectService={handleSelectServiceFromHero} />

      {/* Interactive Project Inspector Modal with Case Navigation */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        onRequestSimilar={(category) => {
          scrollToContact(
            category as ServiceTierId,
            lang === 'en'
              ? `Hello, I was impressed by the ${selectedProject?.title} project in your portfolio and would like a quote for a similar solution.`
              : `Hola, me interesó el proyecto ${selectedProject?.title} de su portfolio y deseo cotizar una solución análoga.`
          );
        }}
      />

      {/* Boutique Smoked-Crystal Floating WhatsApp Action */}
      <a
        href={`https://wa.me/5491150977425?text=${encodeURIComponent(getFloatingWaMessage())}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3.5 bg-[#0e0e12]/90 hover:bg-[#14141a] backdrop-blur-xl text-white rounded-full shadow-2xl border border-amber-400/35 hover:border-emerald-400/60 active:scale-95 transition-all flex items-center justify-center group"
        aria-label="Contact via WhatsApp directly"
      >
        <span className="relative flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-emerald-400" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400" />
        </span>
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold text-amber-100 px-0 group-hover:px-2.5">
          {t('floating_wa_label')}
        </span>
      </a>
    </div>
  );
}

export default function App() {
  return (
    <ThemeLanguageProvider>
      <AppContent />
    </ThemeLanguageProvider>
  );
}
