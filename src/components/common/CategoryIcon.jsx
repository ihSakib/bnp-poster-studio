import {
  Cake,
  Flower2,
  Flame,
  Award,
  Flag,
  PartyPopper,
  HeartHandshake,
  Megaphone,
  Users,
  Presentation,
  ClipboardCheck,
  Sparkles,
  CalendarHeart,
} from "lucide-react";

const ICON_MAP = {
  Cake,
  Flower2,
  Flame,
  Award,
  Flag,
  PartyPopper,
  HeartHandshake,
  Megaphone,
  Users,
  Presentation,
  ClipboardCheck,
  Sparkles,
  CalendarStar: CalendarHeart,
};

export function CategoryIcon({ name, className = "h-5 w-5" }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}
