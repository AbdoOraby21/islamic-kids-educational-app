import {
  Sparkles, Waves, Smile, Hand, Ear, Footprints, BookOpen, Star, Shield, Heart, Clock, Trophy,
  Moon, Sun, Crown, Landmark, HandHeart, Users, BadgeCheck, HeartHandshake, BookHeart, Sprout,
  Droplets, ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Volume2, Lock, Home, Award, Medal,
  Printer, X, Check, CheckCircle2, XCircle, RefreshCw, Baby, UserRoundPlus, Trash2, BarChart3,
  Timer, Quote, Lightbulb, Compass, ListOrdered, GraduationCap, Flag, Star as StarIcon, Flower2,
  TreeDeciduous, PartyPopper, AudioLines, Sparkle, Cloud, Bell, Info, ArrowRight, User,
  type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  Sparkles, Waves, Smile, Hand, Ear, Footprints, BookOpen, Star, Shield, Heart, Clock, Trophy,
  Moon, Sun, Crown, Landmark, HandHeart, Users, BadgeCheck, HeartHandshake, BookHeart, Sprout,
  Droplets, ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Volume2, Lock, Home, Award, Medal,
  Printer, X, Check, CheckCircle2, XCircle, RefreshCw, Baby, UserRoundPlus, Trash2, BarChart3,
  Timer, Quote, Lightbulb, Compass, ListOrdered, GraduationCap, Flag, Flower2, TreeDeciduous,
  PartyPopper, AudioLines, Sparkle, Cloud, Bell, Info, ArrowRight, User, StarIcon,
};

export function Icon({ name, size = 20, strokeWidth = 2.4, className, style }: {
  name: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const Cmp = ICONS[name] ?? Star;
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} style={style} />;
}
