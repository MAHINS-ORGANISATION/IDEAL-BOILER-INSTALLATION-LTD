/** Catalog items — no pricing (per product policy). */

import type { ImageSource } from 'expo-image';

export type CatalogCategory = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  image: ImageSource;
};

export type CatalogItem = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
};

/** Hero image for cart / checkout line items (from parent category). */
export function getCatalogItemImage(item: CatalogItem): ImageSource {
  return CATEGORIES.find((c) => c.id === item.categoryId)?.image ?? require('../assets/images/hero.jpg');
}

export const CATEGORIES: CatalogCategory[] = [
  {
    id: 'heat',
    title: 'Heating & boilers',
    subtitle: 'Installations, upgrades, system design',
    icon: 'flame',
    image: require('../assets/images/cat-heating.jpg'),
  },
  {
    id: 'cool',
    title: 'Air conditioning',
    subtitle: 'Split systems, comfort cooling',
    icon: 'snow',
    image: require('../assets/images/cat-cooling.jpg'),
  },
  {
    id: 'care',
    title: 'Care & compliance',
    subtitle: 'Servicing, safety checks, certificates',
    icon: 'shield-checkmark',
    image: require('../assets/images/cat-care.jpg'),
  },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'combi-install',
    categoryId: 'heat',
    name: 'Combi boiler installation',
    description: 'Full replacement with flush, controls, and handover walkthrough.',
  },
  {
    id: 'system-upgrade',
    categoryId: 'heat',
    name: 'System boiler upgrade',
    description: 'Cylinder, controls, and zoning improvements for even heat distribution.',
  },
  {
    id: 'underfloor',
    categoryId: 'heat',
    name: 'Underfloor heating integration',
    description: 'Design and commissioning with your heat source.',
  },
  {
    id: 'split-ac',
    categoryId: 'cool',
    name: 'Wall-mounted split AC',
    description: 'Quiet indoor units with efficient outdoor placement.',
  },
  {
    id: 'multi-split',
    categoryId: 'cool',
    name: 'Multi-split system',
    description: 'Multiple rooms from a single outdoor unit where suitable.',
  },
  {
    id: 'ventilation',
    categoryId: 'cool',
    name: 'Ventilation assessment',
    description: 'Airflow and comfort review with practical recommendations.',
  },
  {
    id: 'annual-service',
    categoryId: 'care',
    name: 'Annual boiler service',
    description: 'Safety inspection, combustion check, and service record.',
  },
  {
    id: 'gas-safety',
    categoryId: 'care',
    name: 'Landlord gas safety certificate',
    description: 'CP12 preparation and compliance documentation.',
  },
  {
    id: 'powerflush',
    categoryId: 'care',
    name: 'System cleanse',
    description: 'Restore circulation and protect components.',
  },
];

export const PROJECT_SHOWCASE = [
  {
    id: 'p1',
    title: 'Victorian terrace — full heating refresh',
    caption: 'New boiler, smart controls, balanced radiators.',
    location: 'Hackney, London',
    duration: '3 days',
    highlights: ['Combi conversion', 'Smart thermostat zoning', 'System balancing'],
    image: require('../assets/images/project-victorian.jpg'),
  },
  {
    id: 'p2',
    title: 'Penthouse — comfort cooling',
    caption: 'Discreet multi-split with minimal visual impact.',
    location: 'Canary Wharf, London',
    duration: '2 days',
    highlights: ['Low-noise indoor units', 'Hidden line routes', 'Commissioning & handover'],
    image: require('../assets/images/project-penthouse.jpg'),
  },
  {
    id: 'p3',
    title: 'Family home — zoning upgrade',
    caption: 'Room-by-room comfort with efficient scheduling.',
    location: 'Greenwich, London',
    duration: '2 days',
    highlights: ['TRV optimization', 'Schedule automation', 'Comfort verification'],
    image: require('../assets/images/project-family.jpg'),
  },
];

export const BLOG_POSTS = [
  {
    id: 'b1',
    title: 'When to plan a boiler replacement',
    excerpt:
      'Noise, uneven heat, and rising energy use are signals to plan ahead—before winter demand.',
    readMinutes: 4,
    category: 'Heating',
    image: require('../assets/images/blog-replacement.jpg'),
    details:
      'A proactive replacement plan helps avoid emergency outages in peak winter. We recommend checking system age, maintenance history, and comfort consistency before finalizing a scope.',
  },
  {
    id: 'b2',
    title: 'AC sizing without the guesswork',
    excerpt:
      'Comfort is about load, insulation, and airflow together—not only room size.',
    readMinutes: 5,
    category: 'Cooling',
    image: require('../assets/images/blog-ac.jpg'),
    details:
      'Correct sizing blends heat gain, occupancy, and ventilation needs. Oversized systems can short-cycle and underperform, while right-sized systems improve comfort and efficiency.',
  },
  {
    id: 'b3',
    title: 'Servicing: what good looks like',
    excerpt:
      'A structured service protects warranties and keeps combustion settings in spec.',
    readMinutes: 3,
    category: 'Maintenance',
    image: require('../assets/images/blog-servicing.jpg'),
    details:
      'A quality service includes safety checks, combustion confirmation, controls review, and practical recommendations. Clear records also simplify compliance and future troubleshooting.',
  },
];

export const IMAGES = {
  hero: require('../assets/images/hero.jpg'),
  drawer: require('../assets/images/drawer.jpg'),
} as const;
