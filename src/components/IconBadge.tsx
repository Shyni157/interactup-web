import React from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  Cpu,
  Globe2,
  GraduationCap,
  HandHeart,
  Heart,
  Layers,
  MapPin,
  Megaphone,
  Mic,
  PackageCheck,
  Rocket,
  Share2,
  Sparkles,
  Theater,
  Trophy,
  Users,
} from 'lucide-react';
import { IconKey } from '../types/interactup';

interface IconBadgeProps {
  icon: IconKey;
  tone?: 'sakura' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'square' | 'circle';
}

const ICON_MAP: Record<IconKey, React.ComponentType<{ className?: string }>> = {
  mic: Mic,
  heart: Heart,
  users: Users,
  graduation: GraduationCap,
  briefcase: Briefcase,
  rocket: Rocket,
  globe: Globe2,
  compass: Compass,
  clipboard: ClipboardCheck,
  package: PackageCheck,
  'bar-chart': BarChart3,
  megaphone: Megaphone,
  building: Building2,
  sparkles: Sparkles,
  award: Award,
  theater: Theater,
  share: Share2,
  layers: Layers,
  book: BookOpen,
  'hand-heart': HandHeart,
  trophy: Trophy,
  cpu: Cpu,
  'map-pin': MapPin,
};

export const IconBadge: React.FC<IconBadgeProps> = ({
  icon,
  tone = 'sakura',
  size = 'md',
  shape = 'square',
}) => {
  const Icon = ICON_MAP[icon] || Sparkles;

  const sizeClass =
    size === 'sm'
      ? 'w-8 h-8'
      : size === 'lg'
      ? 'w-12 h-12'
      : 'w-10 h-10';

  const iconSize =
    size === 'sm'
      ? 'w-4 h-4'
      : size === 'lg'
      ? 'w-6 h-6'
      : 'w-5 h-5';

  const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';

  const toneClass =
    tone === 'sakura'
      ? 'bg-[#C86D84]/12 text-[#C86D84]'
      : 'bg-[#6C91B0]/14 text-[#6C91B0]';

  return (
    <div
      className={`${sizeClass} ${shapeClass} ${toneClass} inline-flex items-center justify-center shrink-0`}
      aria-hidden="true"
    >
      <Icon className={iconSize} />
    </div>
  );
};
