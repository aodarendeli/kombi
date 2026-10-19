import { Flame, Snowflake, Sparkles, Droplet, Wrench, type LucideIcon } from "lucide-react";
import type { Hizmet } from "@/lib/data/hizmetler";

const ikonlar: Record<Hizmet["ikon"], LucideIcon> = {
  Flame,
  Snowflake,
  Sparkles,
  Droplet,
  Wrench,
};

export function hizmetIkonu(hizmet: Hizmet): LucideIcon {
  return ikonlar[hizmet.ikon];
}
