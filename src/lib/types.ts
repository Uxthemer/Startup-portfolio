import { LucideIcon } from 'lucide-react';

export interface NavLink {
  label: string;
  to: string;
}

export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ShowcaseTab {
  id: string;
  title: string;
  image: string;
  description: string;
}

export interface PortfolioItem {
  id: number;
  category: string;
  image: string;
  title: string;
  tags: string[];
}

export interface PricingTier {
  name: string;
  price: string;
  popular: boolean;
  features: string[];
}
