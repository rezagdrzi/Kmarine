'use client';

import {
  Cog,
  Wrench,
  Gauge,
  Filter,
  Zap,
  Radar,
  ShieldCheck,
  Anchor,
  Wind,
  ThermometerSnowflake,
  Boxes,
  Globe,
  Ship,
  Headphones,
  Settings,
  Package,
  type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  Cog, Wrench, Gauge, Filter, Zap, Radar, ShieldCheck, Anchor,
  Wind, ThermometerSnowflake, Boxes, Globe, Ship, Headphones,
  Settings, Package,
};

export function Icon({ name, className }: { name?: string | null; className?: string }) {
  const C = (name && map[name]) || Package;
  return <C className={className} />;
}
