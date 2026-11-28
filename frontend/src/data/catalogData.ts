import { CatalogItem } from '../types/marketplace';

export const INITIAL_ACTIVE_FILTERS = ['In Stock', 'Porsche', 'Supercars', 'Price: ₹50L+'];

export const CATALOG_CATEGORIES_TREE = [
  {
    id: 'vehicles',
    label: 'Vehicles',
    icon: 'directions_car',
    defaultOpen: true,
    items: [
      { label: 'Supercars', count: 18, defaultChecked: true },
      { label: 'Grand Tourers', count: 12, defaultChecked: false },
      { label: 'Track Specials', count: 7, defaultChecked: false },
    ],
  },
  {
    id: 'superbikes',
    label: 'Superbikes',
    icon: 'two_wheeler',
    defaultOpen: false,
    items: [
      { label: 'SuperSport', count: 42, defaultChecked: false },
      { label: 'Naked Street', count: 19, defaultChecked: false },
      { label: 'Hyper Adventure', count: 14, defaultChecked: false },
    ],
  },
  {
    id: 'performance-spares',
    label: 'Performance Spares',
    icon: 'speed',
    defaultOpen: true,
    items: [
      { label: 'Braking Systems', count: 310, defaultChecked: true },
      { label: 'Titanium Exhausts', count: 195, defaultChecked: true },
      { label: 'Suspension Systems', count: 142, defaultChecked: false },
      { label: 'Turbochargers & Intakes', count: 87, defaultChecked: false },
    ],
  },
  {
    id: 'wheels-tyres',
    label: 'Wheels & Tyres',
    icon: 'tire_repair',
    defaultOpen: false,
    items: [
      { label: 'Track Slick Tyres', count: 210, defaultChecked: false },
      { label: 'Monoblock Forged Rims', count: 98, defaultChecked: false },
    ],
  },
  {
    id: 'electronics',
    label: 'Electronics & Telematics',
    icon: 'memory',
    defaultOpen: false,
    items: [
      { label: 'ECU Tuners', count: 64, defaultChecked: false },
      { label: 'Lap Data Loggers', count: 33, defaultChecked: false },
    ],
  },
];

export const BRAND_FILTERS = [
  { name: 'Porsche', count: 142, defaultChecked: true },
  { name: 'BMW M', count: 88, defaultChecked: false },
  { name: 'Ferrari', count: 34, defaultChecked: false },
  { name: 'Lamborghini', count: 29, defaultChecked: false },
  { name: 'Ducati', count: 65, defaultChecked: false },
  { name: 'Brembo', count: 310, defaultChecked: true },
  { name: 'Akrapovič', count: 195, defaultChecked: true },
  { name: 'Michelin Motorsport', count: 420, defaultChecked: false },
];

export const POWERTRAIN_FILTERS = [
  { name: 'V8 Twin-Turbo', defaultChecked: true },
  { name: 'V10 / V12 NA', defaultChecked: false },
  { name: 'Flat-6 Boxer', defaultChecked: true },
  { name: 'All-Electric 800V', defaultChecked: false },
  { name: 'Hybrid e-AWD', defaultChecked: false },
];

export const CONDITION_FILTERS = [
  { name: 'Brand New (0 km)', defaultChecked: true },
  { name: 'Apex Certified Pre-Owned', defaultChecked: true },
  { name: '100% Genuine OEM Spec', defaultChecked: true },
  { name: 'Factory Sealed Crate', defaultChecked: false },
];

export const DISPATCH_FILTERS = [
  { name: 'Ready For Immediate Dispatch', dot: true, defaultChecked: true },
  { name: 'Available at Showroom', dot: false, defaultChecked: true },
  { name: 'Pre-Order 2025 Slot', dot: false, defaultChecked: false },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'porsche-911-turbo-s',
    slug: 'porsche-911-gt3-rs',
    category: 'supercars',
    brand: 'Porsche',
    powertrain: 'Flat-6 Boxer',
    condition: ['Brand New (0 km)', 'Apex Certified Pre-Owned'],
    dispatchStatus: ['Ready For Immediate Dispatch', 'Available at Showroom'],
    rating: 4.9,
    badges: [
      { label: 'Apex Certified', variant: 'secondary' },
      { label: 'Showroom Ready', variant: 'neutral' },
    ],
    codeLeft: 'VIN: WP0ZZZ99ZNS19842',
    codeRight: 'MUMBAI MARQUE STOCK',
    title: '2024 Porsche 911 Turbo S',
    subtitle: 'Guards Red • Clubsport Interior Package',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBvrtBj7J5FudHcvaLQx4Vk7GKIaMxTziQs31IyM0Ge5jtP8xwT4EEGVQo6cIhF1v9b1dtV80McGeCHinBj28LrmvLF6a_sATfT_MTWA_kh0enz4OHAD3fjrGsI6iQIxr10NBBNP4lxVaLbs2M928LJRvhX62ZT1U7BwKX-jf6uGkTw74z1yjNTC6JNN5bzKqQrG475chp7BHCC_iMtmGd8r_R46wmINAR7tnn0bWvo',
    imageAlt:
      'Glossy Guards Red Porsche 911 Turbo S parked inside a futuristic dark automotive pavilion with polished black reflective marble flooring, laser blue ambient perimeter illumination, aggressive front aerokit visible, ultra-sharp studio photography with intense contrast and high dynamic range',
    specs: [
      { label: 'Power', value: '640 HP' },
      { label: '0-100 km/h', value: '2.7 s', highlight: true },
      { label: 'Top V-Max', value: '330 km/h' },
    ],
    priceLabel: 'Atelier Baseline',
    price: 33500000,
    primaryAction: 'Configure & Buy',
    secondaryAction: 'Compare Specs',
    compareSpecSummary: '640 HP • ₹3.35 CR',
    compareThumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2n_Uw40GpqDoQGTnVJl6zZfvgrjzlyIiXjrqry_ncG4HBvVWZb4m-KRM4oMIFV0GEg_nk2eyY492gMV3hc5b_3oy-HIMOUtOL_MIe9SQKpIh795PaZIeg8Th3pE_5PayBPpyCKBvdIDZORWfJLsUdIIXadLr-7O8fskvIK7-kjGh6-0PST4Fc-k6Kp5Q-adyzGGzLrpGNMj012AHHQ6skNUD689xCv-k7To8b3zSg',
    detailRoute: '/vehicles/porsche-911-gt3-rs',
  },
  {
    id: 'ducati-streetfighter-v4-sp2',
    slug: 'ducati-streetfighter-v4-sp2',
    category: 'superbikes',
    brand: 'Ducati',
    condition: ['Brand New (0 km)', '100% Genuine OEM Spec'],
    dispatchStatus: ['Ready For Immediate Dispatch', 'Available at Showroom'],
    rating: 5.0,
    badges: [
      { label: 'Rare Allocation', variant: 'primary' },
      { label: '1 of 5 IN India', variant: 'neutral' },
    ],
    codeLeft: 'CHASSIS: DUC-SP2-088',
    codeRight: 'ATELIER VAULT READY',
    title: 'Ducati Streetfighter V4 SP2',
    subtitle: 'Winter Test Livery • Carbon Rims Spec',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDo99yeuJ2iZyOWHXESME0KUUckWcEAozPaOIZkyHkGBeN6hk0AW3lMExS0s6o5K1ii8c6CkPbKe3XDJ4AWYxvlKMp4ti3E7hCadU8eegOYDIOJesTxMyEDRZsMzuoaedemOenONkbTNm3WmZAnLM47GYQVDxUP5ol1aCT1qUbl-VwsO4wYmyjHcBWIdPSlXj_J9D301wR1DhG1a0GW40dCigLRTX1yd6u9kHhlSXSX',
    imageAlt:
      'Matte carbon-fiber and brushed aluminum 2024 Ducati Streetfighter V4 SP2 with Winter Test livery, red accents on forged magnesium wheels, extreme angle studio shot in low key lighting with sharp cyan rim light highlighting the bare carbon bodywork',
    specs: [
      { label: 'Peak Power', value: '208 HP' },
      { label: 'Dry Weight', value: '177 kg', highlight: true },
      { label: 'Engine', value: '1,103 cc' },
    ],
    priceLabel: 'Exclusive Ex-Showroom',
    price: 3850000,
    primaryAction: 'Reserve Now',
    secondaryAction: 'Add to Cart',
    compareSpecSummary: '208 HP • ₹38.5 L',
    compareThumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCJjap3pDaUpdHk7lXhN92J5KzCQVKXjWHbJx1MBpiMVsTxjHxKHauQLis56_4IsrpFjqpLSidZ8kxfAfw9F_3XRgFn-_3nMwSmzk1squ155mH3Hod2AOckofPTeltXv2spsjzwAXYTQhUxvyyggK8UGt-EZN4N9V9q7gFcx_aZ28RLgQ9GS-pKo5-MKEBdfGkFxUlxx8laxRc2S4HCH52K2ZkSq-EWKKm2rG5EvDoT',
    detailRoute: '/vehicles/porsche-911-gt3-rs',
  },
  {
    id: 'akrapovic-titanium-race-exhaust',
    slug: 'akrapovic-titanium-race-exhaust',
    category: 'performance-accessories',
    brand: 'Akrapovič',
    condition: ['100% Genuine OEM Spec', 'Factory Sealed Crate'],
    dispatchStatus: ['Ready For Immediate Dispatch'],
    rating: 4.9,
    badges: [
      { label: '100% Genuine OEM', variant: 'neutral' },
      { label: '-5% Discount', variant: 'discount' },
    ],
    codeLeft: 'PART # S-PO/TI/18',
    codeRight: 'FOR PORSCHE 992 GT3',
    title: 'Akrapovič Titanium Race Exhaust',
    subtitle: 'Full Aerospace Grade Titanium Matrix',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDw3V0uMXa9FwbmR5hzN4j5qLkJ-3FbR0W-TGZ3ndNpwGfHm-qUajEKtIPYwo0Lot_IG5qmfLF6F4Z9a7XN4QXkxRGMeZmAXbC3qOLN0bHnJk2s-OGhSrSuh7rhvT_YP9ZpKA0IKLzkSAwAzq2-1nx0XcwIruhUfp-wsAGyH4aWumsbujpHybFUVh5s-7laQ4wfaokSDMdNWWiqnBTLEe2BDeJcjYydwNgrRpS11meb',
    imageAlt:
      'High precision studio shot of an Akrapovic titanium exhaust system with blue heat anodized exhaust tips and laser engraved Akrapovic logo, resting on an obsidian carbon display table under cold cinematic technical lighting',
    specs: [
      { label: 'Dyno Gain', value: '+12.4 BHP', highlight: true },
      { label: 'Weight Delta', value: '-8.2 kg', highlight: true },
      { label: 'Sound Level', value: '112 dB' },
    ],
    priceLabel: 'In Stock - Ready',
    originalPrice: 710000,
    price: 675000,
    primaryAction: 'Add to Cart',
    secondaryAction: 'Instant Checkout',
    compareSpecSummary: '+12.4 BHP • ₹6.75 L',
    compareThumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDw3V0uMXa9FwbmR5hzN4j5qLkJ-3FbR0W-TGZ3ndNpwGfHm-qUajEKtIPYwo0Lot_IG5qmfLF6F4Z9a7XN4QXkxRGMeZmAXbC3qOLN0bHnJk2s-OGhSrSuh7rhvT_YP9ZpKA0IKLzkSAwAzq2-1nx0XcwIruhUfp-wsAGyH4aWumsbujpHybFUVh5s-7laQ4wfaokSDMdNWWiqnBTLEe2BDeJcjYydwNgrRpS11meb',
  },
  {
    id: 'brembo-ccm-400',
    slug: 'brembo-carbon-ceramic-brake-kit',
    category: 'oem-spare-parts',
    brand: 'Brembo',
    condition: ['100% Genuine OEM Spec', 'Brand New (0 km)'],
    dispatchStatus: ['Ready For Immediate Dispatch', 'Available at Showroom'],
    rating: 4.8,
    badges: [
      { label: 'Track Verified', variant: 'neutral' },
      { label: 'BMW M3 / M4 (G80/G82)', variant: 'neutral' },
    ],
    codeLeft: 'SKU: BRM-CCM-400',
    codeRight: '400X38MM ROTOR',
    title: 'Brembo Carbon Ceramic Brake Kit',
    subtitle: 'Complete Front Axle Assembly • 6-Piston Caliper',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCV936eXHU99QD5ujkq7g0jRTUAe77mWeAkQAKbLvrixGxT8VsFtcirLNmT-H2GqRzzbfy2qUXeFbcfxYJPNbfxzWeI3SqGRMpcnUhlj4DG_eWHHvXktMb68Q5EqIhYwthR_zc65udUEikAdg2jexNq9CG5GImxQ1XsngY3aHyjXo9xQZjFko99TGIa9nxm4snxFGL7Wx3rGiBNsBS0PCX2-VQ0XhDfe7Vt1UCFvcqc',
    imageAlt:
      'Extreme macro product photograph of a Brembo carbon ceramic brake disc with gold-anodized 6-piston monobloc caliper, woven composite carbon texture clearly visible under focused surgical studio lighting on a dark metallic surface',
    specs: [
      { label: 'Disc Material', value: 'CCM Matrix' },
      { label: 'Thermal Limit', value: '1,050°C', highlight: true },
      { label: 'Fitment', value: 'Plug & Play' },
    ],
    priceLabel: 'Import Duty Paid',
    price: 920000,
    primaryAction: 'Add to Cart',
    secondaryAction: 'Fitment Guide',
    compareSpecSummary: '1,050°C • ₹9.20 L',
    compareThumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCV936eXHU99QD5ujkq7g0jRTUAe77mWeAkQAKbLvrixGxT8VsFtcirLNmT-H2GqRzzbfy2qUXeFbcfxYJPNbfxzWeI3SqGRMpcnUhlj4DG_eWHHvXktMb68Q5EqIhYwthR_zc65udUEikAdg2jexNq9CG5GImxQ1XsngY3aHyjXo9xQZjFko99TGIa9nxm4snxFGL7Wx3rGiBNsBS0PCX2-VQ0XhDfe7Vt1UCFvcqc',
  },
  {
    id: 'ohlins-ttx-gp',
    slug: 'ohlins-ttx-gp-rear-monoshock',
    category: 'electronics',
    brand: 'Ducati',
    condition: ['100% Genuine OEM Spec', 'Factory Sealed Crate'],
    dispatchStatus: ['Ready For Immediate Dispatch'],
    rating: 4.9,
    badges: [
      { label: 'MotoGP Derived', variant: 'neutral' },
      { label: 'Öhlins Factory', variant: 'neutral' },
    ],
    codeLeft: 'CODE: DU-468',
    codeRight: 'PANIGALE V4/V2',
    title: 'Öhlins TTX GP Rear Monoshock',
    subtitle: 'Twin Tube Technology with Dual Click Adjuster',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC7-yUDr4QlTE59nP5-eaWXlD0BbPebgC-ENe1HpCi2z5zVj2pRrEiIBB5YNvUP2gXH9VypRbSsjH3BGlCPGjBvBUbzCjZ1xKFcQ_PC3LMKZvFptTn9cl1q5lXg13Bo7Ysuv9vKifUEklQA-WlhLVexo8t055LMdhAjxavH0GGpUUqHRJFlQczpjstXwj-t9F_8-Xcj4HAvh9SYYHtShHnGnJA8vo4CESAftzEplagq',
    imageAlt:
      'Industrial studio shot of a gold anodized Ohlins TTX GP rear monoshock shock absorber with high-tension yellow coil spring, precision adjustment clickers, displayed on brushed dark titanium stand against deep obsidian background',
    specs: [
      { label: 'Damping', value: '40-Way' },
      { label: 'Piston Dia', value: '36 mm', highlight: true },
      { label: 'Spring', value: 'Bespoke' },
    ],
    priceLabel: 'Express Air Courier',
    price: 185000,
    primaryAction: 'Add to Cart',
    secondaryAction: 'Dyno Setup',
    compareSpecSummary: '40-Way • ₹1.85 L',
    compareThumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC7-yUDr4QlTE59nP5-eaWXlD0BbPebgC-ENe1HpCi2z5zVj2pRrEiIBB5YNvUP2gXH9VypRbSsjH3BGlCPGjBvBUbzCjZ1xKFcQ_PC3LMKZvFptTn9cl1q5lXg13Bo7Ysuv9vKifUEklQA-WlhLVexo8t055LMdhAjxavH0GGpUUqHRJFlQczpjstXwj-t9F_8-Xcj4HAvh9SYYHtShHnGnJA8vo4CESAftzEplagq',
  },
  {
    id: 'michelin-cup-2-r',
    slug: 'michelin-pilot-sport-cup-2-r',
    category: 'tyres-wheels',
    brand: 'Michelin Motorsport',
    condition: ['Brand New (0 km)', '100% Genuine OEM Spec'],
    dispatchStatus: ['Ready For Immediate Dispatch', 'Available at Showroom'],
    rating: 4.7,
    badges: [
      { label: 'Ultra HP Track', variant: 'secondary' },
      { label: 'Nürburgring Spec', variant: 'neutral' },
    ],
    codeLeft: 'SIZE: 325/30 ZR21',
    codeRight: '(108Y) XL TL',
    title: 'Michelin Pilot Sport Cup 2 R',
    subtitle: 'Competition Semi-Slick • Street Legal Extreme Grip',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuArtDFc5Lv3xLb7fnkvM612_An1FEcCMWoSeweW-Pzf9EebuiHX6v_tQTNCk-x_e6im3-XVi0ds5NgArseEMhpNrfO2rRhMiUC-vn-z4jwKS4dJBK1JyhGWyhJ3HifRU1HQD4ynlg51Ucuze_-2ALaIA3J_3HkdCbve-jpXRenTtYPA1KU-BF6gw8b035oJivV8vssIUUtBYPXGC7yIf7zmgXmpokkECybDKfv5GKZl',
    imageAlt:
      'Studio hero image of Michelin Pilot Sport Cup 2 R semi-slick motorsport tire showing deep asymmetric tread grooves, velvet sidewall touch technology with checkered flag pattern, dark carbon ambient surroundings with crisp spotlight',
    specs: [
      { label: 'Compound', value: 'Bi-Gel RS' },
      { label: 'Lateral G', value: '1.45 G', highlight: true },
      { label: 'Speed Sym', value: '>300 km/h' },
    ],
    priceLabel: 'Price Per Tyre',
    price: 78000,
    primaryAction: 'Add Set of 4',
    secondaryAction: 'Add Single',
    compareSpecSummary: '1.45 G • ₹78,000',
    compareThumb:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuArtDFc5Lv3xLb7fnkvM612_An1FEcCMWoSeweW-Pzf9EebuiHX6v_tQTNCk-x_e6im3-XVi0ds5NgArseEMhpNrfO2rRhMiUC-vn-z4jwKS4dJBK1JyhGWyhJ3HifRU1HQD4ynlg51Ucuze_-2ALaIA3J_3HkdCbve-jpXRenTtYPA1KU-BF6gw8b035oJivV8vssIUUtBYPXGC7yIf7zmgXmpokkECybDKfv5GKZl',
  },
];
