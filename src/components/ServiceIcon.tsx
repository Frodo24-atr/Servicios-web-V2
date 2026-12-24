import React from 'react';
import {
  BarChart3,
  BellRing,
  Building2,
  CalendarClock,
  ClipboardCheck,
  FileScan,
  FolderKanban,
  Layers,
  LayoutTemplate,
  MessageSquare,
  Plug,
  RefreshCw,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import { ServiceIconName } from '../types';

const ICON_MAP: Record<ServiceIconName, React.FC<{ className?: string }>> = {
  layout: LayoutTemplate,
  building: Building2,
  'shopping-bag': ShoppingBag,
  'refresh-cw': RefreshCw,
  'shield-check': ShieldCheck,
  layers: Layers,
  users: Users,
  calendar: CalendarClock,
  smartphone: Smartphone,
  rocket: Rocket,
  workflow: Workflow,
  'message-square': MessageSquare,
  sparkles: Sparkles,
  plug: Plug,
  'file-scan': FileScan,
  'folder-kanban': FolderKanban,
  'bell-ring': BellRing,
  wrench: Wrench,
  'clipboard-check': ClipboardCheck,
  'bar-chart': BarChart3,
};

export const ServiceIcon: React.FC<{ name: ServiceIconName; className?: string }> = ({
  name,
  className = 'w-4 h-4',
}) => {
  const Icon = ICON_MAP[name] ?? Layers;
  return <Icon className={className} aria-hidden="true" />;
};
