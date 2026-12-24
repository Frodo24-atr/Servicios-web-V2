import React, { Suspense } from 'react';
import { Info } from 'lucide-react';
import { Language, ServiceAreaId, ServiceId } from '../../types';

const WebDemos = React.lazy(() => import('./WebDemos'));
const SystemsDemos = React.lazy(() => import('./SystemsDemos'));
const AutomationDemos = React.lazy(() => import('./AutomationDemos'));
const DigitalizationDemos = React.lazy(() => import('./DigitalizationDemos'));

interface ServiceDemoLoaderProps {
  categoryId: ServiceAreaId;
  serviceId: ServiceId;
  caption: string;
  lang: Language;
}

class DemoErrorBoundary extends React.Component<
  { fallbackLabel: string; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallbackLabel: string; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 text-xs text-zinc-400 text-center">
          {this.props.fallbackLabel}
        </div>
      );
    }
    return this.props.children;
  }
}

export const ServiceDemoLoader: React.FC<ServiceDemoLoaderProps> = ({
  categoryId,
  serviceId,
  caption,
  lang,
}) => {
  const renderDemo = () => {
    switch (categoryId) {
      case 'web':
        return <WebDemos serviceId={serviceId} lang={lang} />;
      case 'systems':
        return <SystemsDemos serviceId={serviceId} lang={lang} />;
      case 'automation':
        return <AutomationDemos serviceId={serviceId} lang={lang} />;
      case 'digitalization':
        return <DigitalizationDemos serviceId={serviceId} lang={lang} />;
    }
  };

  return (
    <div
      data-testid={`service-demo-${serviceId}`}
      className="rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-[#0e0e13] text-zinc-100 overflow-hidden shadow-lg shadow-black/10 dark:shadow-black/40"
    >
      <div className="px-4 sm:px-5 py-3 border-b border-white/[0.08] bg-[#13131a] flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-mono text-[#e5c787]">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>
            {lang === 'en'
              ? 'Illustrative interactive demo · Fictitious sample data'
              : 'Demostración interactiva ilustrativa · Datos ficticios'}
          </span>
        </span>
        <span className="text-[11px] font-mono text-zinc-400">
          {lang === 'en' ? 'Local simulation only' : 'Simulación local sin envíos reales'}
        </span>
      </div>

      <div className="p-4 sm:p-6">
        <DemoErrorBoundary
          fallbackLabel={
            lang === 'en'
              ? 'Preview could not be loaded. Refresh the page to retry.'
              : 'No se pudo cargar la vista previa. Recargá la página para reintentar.'
          }
        >
          <Suspense
            fallback={
              <div className="min-h-[200px] flex items-center justify-center text-xs font-mono text-zinc-400">
                {lang === 'en' ? 'Loading interactive preview...' : 'Cargando demostración interactiva...'}
              </div>
            }
          >
            {renderDemo()}
          </Suspense>
        </DemoErrorBoundary>
      </div>

      <div className="px-4 sm:px-5 py-3 border-t border-white/[0.08] bg-[#111116] text-xs text-zinc-400">
        {caption}
      </div>
    </div>
  );
};
