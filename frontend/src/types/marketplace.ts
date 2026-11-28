export interface SpecMetric {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface ShowcaseItem {
  id: string;
  category: 'vehicle' | 'superbike' | 'part';
  badge: string;
  badgeVariant: 'secondary' | 'primary' | 'neutral';
  brand: string;
  metaRight: string;
  title: string;
  image: string;
  imageAlt: string;
  specs?: SpecMetric[];
  description?: string;
  priceLabel: string;
  price: number;
  primaryActionLabel: string;
  secondaryActionLabel: string;
  routeTo?: string;
}

export interface CollectionCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  route: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  vehicleAndCity: string;
  quote: string;
  avatar: string;
  avatarAlt: string;
}

export interface CatalogItem {
  id: string;
  slug: string;
  category: 'supercars' | 'superbikes' | 'oem-spare-parts' | 'performance-accessories' | 'tyres-wheels' | 'electronics';
  brand: string;
  powertrain?: string;
  condition: string[];
  dispatchStatus: string[];
  rating: number;
  badges: { label: string; variant: 'secondary' | 'primary' | 'neutral' | 'discount' }[];
  codeLeft: string;
  codeRight: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  specs: SpecMetric[];
  priceLabel: string;
  originalPrice?: number;
  price: number;
  primaryAction: string;
  secondaryAction: string;
  compareSpecSummary: string;
  compareThumb: string;
  detailRoute?: string;
}

export interface CartItem {
  id: string;
  title: string;
  subtitle: string;
  partCode: string;
  warrantyLabel: string;
  unitPrice: number;
  quantity: number;
  image: string;
  imageAlt: string;
}

export interface VehicleMediaItem {
  id: string;
  label: string;
  src: string;
  alt: string;
}

export interface VehicleColorOption {
  name: string;
  label: string;
  hex: string;
}

export interface VehiclePerformanceOption {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  included?: boolean;
}
