import {
  Briefcase,
  Car,
  Coins,
  Film,
  GraduationCap,
  HeartPulse,
  Home,
  Laptop,
  Plane,
  Receipt,
  RotateCcw,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Utensils,
  Wallet,
  Zap,
} from 'lucide-react'

const ICON_MAP = {
  Utensils,
  ShoppingCart,
  Home,
  Car,
  Zap,
  ShoppingBag,
  Film,
  HeartPulse,
  GraduationCap,
  Plane,
  Receipt,
  Briefcase,
  Laptop,
  Wallet,
  TrendingUp,
  RotateCcw,
  Coins,
}

export default function CategoryIcon({ name, className = 'h-4 w-4' }) {
  const Icon = ICON_MAP[name] || Receipt
  return <Icon className={className} strokeWidth={2} />
}
