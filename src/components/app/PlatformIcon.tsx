import { MessageCircle, Instagram, Facebook, Globe, Plane, Hotel } from "lucide-react";
import type { Platform } from "@/lib/mock-data";
import { platformMeta } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const iconMap = {
  whatsapp: MessageCircle,
  instagram: Instagram,
  messenger: Facebook,
  booking: Globe,
  expedia: Plane,
  littlehotelier: Hotel,
};

export function PlatformIcon({ platform, className, size = 14 }: { platform: Platform; className?: string; size?: number }) {
  const Icon = iconMap[platform];
  const meta = platformMeta[platform];
  return (
    <span
      className={cn("inline-flex items-center justify-center rounded-md", className)}
      style={{ backgroundColor: meta.bg, color: meta.color, width: size + 12, height: size + 12 }}
      title={meta.label}
    >
      <Icon size={size} />
    </span>
  );
}