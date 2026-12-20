import {
  AppWindow,
  Bath,
  Building2,
  Cable,
  Cctv,
  Droplets,
  Flame,
  GlassWater,
  Grid3x3,
  Hammer,
  HardHat,
  KeyRound,
  Layers,
  Lock,
  Home,
  PaintRoller,
  Paintbrush,
  Palette,
  Pipette,
  Settings2,
  Snowflake,
  Sofa,
  Sparkles,
  ThermometerSnowflake,
  Truck,
  WashingMachine,
  Wrench,
  Zap,
} from "lucide-react";

const ICON_MAP = {
  Snowflake,
  ThermometerSnowflake,
  Zap,
  Flame,
  KeyRound,
  Layers,
  Lock,
  Home,
  Droplets,
  Bath,
  GlassWater,
  Sparkles,
  Truck,
  WashingMachine,
  PaintRoller,
  Paintbrush,
  Hammer,
  Cable,
  Cctv,
  Pipette,
  Grid3x3,
  AppWindow,
  Palette,
  Sofa,
  Settings2,
  Wrench,
  Building2,
  HardHat,
} as const;

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name as keyof typeof ICON_MAP] || Wrench;
  return <Icon className={className} aria-hidden="true" />;
}
