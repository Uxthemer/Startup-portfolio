import {
    Briefcase,
    Layers,
    LayoutGrid,
    LifeBuoy,
    Settings,
    Zap,
    type LucideIcon,
  } from 'lucide-react';
  import type {
    NavLink,
    Feature,
    ShowcaseTab,
    PortfolioItem,
    PricingTier,
  } from './types';
  
  export const navLinks: NavLink[] = [
    { label: 'Features', to: 'features' },
    { label: 'Showcase', to: 'showcase' },
    { label: 'Portfolio', to: 'portfolio' },
    { label: 'Pricing', to: 'pricing' },
    { label: 'Contact', to: 'contact' },
  ];
  
  export const heroData = {
    headline: 'Build Your Next-Gen App with Stellar UI',
    subheadline:
      "A premium, modern, and responsive SaaS landing page template built with React, TypeScript, and shadcn/ui. Get your project off the ground in record time.",
    ctaPrimary: 'Request a Demo',
    ctaSecondary: 'Watch Video',
  };
  
  export const features: Feature[] = [
    {
      icon: Zap,
      title: 'Blazing Fast Performance',
      description:
        'Optimized for speed and performance, ensuring a smooth and responsive user experience.',
    },
    {
      icon: Layers,
      title: 'Modular & Reusable',
      description:
        'Built with a component-based architecture for easy customization and scalability.',
    },
    {
      icon: LayoutGrid,
      title: 'Modern & Aesthetic Design',
      description:
        'A visually stunning dark-themed UI that will impress your users from the first glance.',
    },
    {
      icon: Briefcase,
      title: 'Business Ready',
      description:
        'Includes all the essential sections a modern SaaS business needs to get started.',
    },
    {
      icon: Settings,
      title: 'Easily Customizable',
      description:
        'Leverage TypeScript and Tailwind CSS to tailor the look and feel to your brand.',
    },
    {
      icon: LifeBuoy,
      title: 'Dedicated Support',
      description:
        'Get access to our team of experts to help you with any questions or issues.',
    },
  ];
  
  export const showcaseTabs: ShowcaseTab[] = [
    {
      id: 'dashboard',
      title: 'Dashboard',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x675/0A0A0A/FFFFFF/png?text=Dashboard',
      description:
        'A comprehensive overview of your key metrics and performance indicators. Monitor your progress at a glance.',
    },
    {
      id: 'analytics',
      title: 'Analytics',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x675/0A0A0A/FFFFFF/png?text=Analytics',
      description:
        'Dive deep into your data with our powerful analytics tools. Uncover insights and make data-driven decisions.',
    },
    {
      id: 'settings',
      title: 'Settings',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x675/0A0A0A/FFFFFF/png?text=Settings',
      description:
        'Customize your experience and configure your account settings to match your preferences and workflow.',
    },
  ];
  
  export const portfolioCategories: string[] = [
    'All',
    'Web Apps',
    'Mobile Design',
    'SaaS Platforms',
  ];
  
  export const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      category: 'Web Apps',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/171717/FFFFFF/png?text=Project+One',
      title: 'Project One',
      tags: ['React', 'Node.js'],
    },
    {
      id: 2,
      category: 'Mobile Design',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/171717/FFFFFF/png?text=Project+Two',
      title: 'Project Two',
      tags: ['Figma', 'UX'],
    },
    {
      id: 3,
      category: 'SaaS Platforms',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/171717/FFFFFF/png?text=Project+Three',
      title: 'Project Three',
      tags: ['TypeScript', 'Supabase'],
    },
    {
      id: 4,
      category: 'Web Apps',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/171717/FFFFFF/png?text=Project+Four',
      title: 'Project Four',
      tags: ['Next.js', 'GraphQL'],
    },
    {
      id: 5,
      category: 'Mobile Design',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/171717/FFFFFF/png?text=Project+Five',
      title: 'Project Five',
      tags: ['Swift', 'Firebase'],
    },
    {
      id: 6,
      category: 'SaaS Platforms',
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400/171717/FFFFFF/png?text=Project+Six',
      title: 'Project Six',
      tags: ['Vue.js', 'AWS'],
    },
  ];
  
  export const pricingTiers: PricingTier[] = [
    {
      name: 'Starter',
      price: '$29',
      popular: false,
      features: [
        'Up to 1,000 users',
        'Basic analytics',
        'Email support',
        '10GB storage',
      ],
    },
    {
      name: 'Business',
      price: '$79',
      popular: true,
      features: [
        'Up to 5,000 users',
        'Advanced analytics',
        'Priority email support',
        '50GB storage',
        'API access',
      ],
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      popular: false,
      features: [
        'Unlimited users',
        'Custom analytics',
        '24/7 dedicated support',
        'Unlimited storage',
        'SSO integration',
      ],
    },
  ];
  
  export const socialLinks: { icon: LucideIcon; href: string }[] = [
    { icon: Briefcase, href: '#' },
    { icon: Layers, href: '#' },
    { icon: LayoutGrid, href: '#' },
  ];
