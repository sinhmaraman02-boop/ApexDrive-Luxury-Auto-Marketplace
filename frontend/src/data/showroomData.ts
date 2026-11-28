import { CollectionCategory, ShowcaseItem, TestimonialItem } from '../types/marketplace';

export const HERO_FEATURED_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCYLMrLZ1MZ_cv6D2C7hjYC_LP3qJ-n_Z2y__8vutoUMVxep873bx973qbDTycm0Ac7O5wLHusJEXQYGkqiNYQKPJIHo6fTTVRzUS_VQUZX1TD_wPxPduO0Hvd32EL-bZFbbLmtO6_GtonSKAIwDuRWPRUXwlZy50-TFVZcnntVGuEdWI_lKleqYrp2CU7uYsJtVfDQFNRiXAnNru1bByxrnYT7UcwDisXZ_saXxbcx';

export const HERO_METRICS = [
  { icon: 'auto_graph', value: '350+', label: 'Exotic Cars Delivered' },
  { icon: 'verified', value: '100%', label: 'Genuine OEM Warranty' },
  { icon: 'rv_hookup', value: 'Instant', label: 'White-Glove Flatbed Delivery' },
  { icon: 'fact_check', value: '120-Point', label: 'Verified PDI Inspection' },
];

export const QUICK_FINDER_OPTIONS = {
  marques: [
    'Porsche Motorsport',
    'Ferrari SpA',
    'BMW M Division',
    'Lamborghini Squadra',
    'Ducati Corse',
    'Kawasaki Ninja',
  ],
  models: [
    'All Active Models',
    '911 GT3 / GT3 RS',
    'M4 Competition',
    'SF90 Stradale',
    'Panigale V4 R',
    'Huracán Tecnica',
  ],
  priceBrackets: ['Up to ₹50 Lakh', '₹50 Lakh - ₹2 Crore', '₹2 Crore - ₹5 Crore+'],
  buildYears: [
    '2024 - 2025 (Factory Delivery)',
    '2022 - 2023',
    '2020 - 2021',
    'Historic / Collector',
  ],
};

export const CURATED_COLLECTIONS: CollectionCategory[] = [
  {
    id: 'exotic-cars',
    code: 'CATEGORY 01',
    title: 'Exotic & Performance Cars',
    subtitle: 'View 48 Active Chassis',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtyLc3j_De36Dk8XtnEp-xfcrCOdTHP25vTq8ZPc3Ep2_STg-d8DlCOkDH1ltKgQdGL5hP4BcK8YDK5Vus3g-sBZsLqqGdKLTM1MERYGtV5lHodnTj-igvqDiwgOJBoRpr88BdI5sNU2ruVeuxz3hglWg_CBKjbVU22_hbzfdsIp-kspcWvZZn6dBKnxDYbk6g0YV5sK83-5ULozJ9r46_lLtfRbKQ_fYcY_BlDCV9',
    imageAlt:
      'A row of exotic supercars in a high-tech obsidian garage with electric cyan underglow, ultra-realistic aerodynamic bodywork, sharp lighting, hypercars.',
    route: '/catalog?category=supercars',
  },
  {
    id: 'superbikes',
    code: 'CATEGORY 02',
    title: 'Liter-Class Superbikes',
    subtitle: 'View 32 Paddock Machines',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAjOEvB4cVDqxBPOu4YJQlU0vM8fnLh6pultM-iME3jpz35djwsqFCnX1T5YsWALU_AkxFLNfOv9Yx7GRIUBnD7GrMX8cvrhXzhYkO44vmFRjkSf4A0qmAYfImF9SAbdwK61weBV2an3e6DN5Wv_jpdeKNseZl8Zc9cfQ0JTTyiGJS_cDz5l-mUA9AJRAKaJ1B_HB48JuFgKK1dFTqm3NPg9wGJQkexrXYcZk6cHP7e',
    imageAlt:
      'A race-ready 1000cc carbon fiber superbike on paddock stands inside an engineering pit garage, laser alignment rigs, sharp neon accents.',
    route: '/catalog?category=superbikes',
  },
  {
    id: 'titanium-exhausts',
    code: 'CATEGORY 03',
    title: 'Akrapovič & Armytrix Exhausts',
    subtitle: 'Valvetronic & Decat Lineups',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBs5x2mvHoQfF1ROcamupFDJII1Yhe6Tu4Yjsa_xEAaVoOyKge_zzzE-28ogvuv40F3RF7lhpSVu5Ha5GciJeFlb9jUakB3XTiBwOJMmIXfBNXytfa51_njRNUlnWPbkQL6WKBC7XHf_iMSBGfuJ71t7-510rglGH0TWF9P7RJRo-BcJYucr5K1zHNfB-IzD27uCofToQP7TUTYLXS9CiB5glRtlAXO8CulzoUmIVcV',
    imageAlt:
      'Intricate blue heat-treated titanium Akrapovic exhaust system with precision TIG welds, carbon tips, studio automotive hardware photography.',
    route: '/catalog?category=performance-accessories',
  },
  {
    id: 'carbon-brakes',
    code: 'CATEGORY 04',
    title: 'Brembo Carbon-Ceramic Brakes',
    subtitle: 'GT-R & Pista Caliper Kits',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCH-olELqojqLT3dPNFqzwqppbSHXruBI8Z4IJuGH9XGRtJMcz6Uo9or1b64CzOx3vhHE24n3yfRvDeteEVeRqnHmcwvJxjq_gfjlcutdE6EsmVYNtb3aubtcwNKgnTInuwoflvYEknyqyC58FW2cGuAFGWF5kMoRO3wLWGiejyb-rL3EgD7OZFJYqKHxoIkcDe8coKvyzfHFJEUSwov7r0dMozTllFAmtzbN-6WC8-',
    imageAlt:
      'Massive drilled carbon-ceramic brake rotor paired with an anodized nickel 6-piston Brembo caliper, metallic carbon weave, macro precision lighting.',
    route: '/catalog?category=performance-accessories',
  },
  {
    id: 'forged-wheels',
    code: 'CATEGORY 05',
    title: 'BBS & OZ Racing Forged Wheels',
    subtitle: 'Centerlock & Flow-Formed',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCMmU1VxQrP6dpFaRCOhSQ0YASN34v_Gr08dhpzKorDcPfJlqQzgj4FFvjygGDSP1pZnZv2ORPW2F5W0dozFnwmYwMMvOQlhnxDaLX5ArDmROdNhH38d8z5ueTHD9hHhwX4VqAjp51rLnjtbfkLkIAKUUqm_OOBgd5hBdGT2fw7BlegJqCbKhDPYWMAs_jPKOaWhVSAnJqo1ZiXSbOR1rkU2KvfbRGiJau8IWMGXWfT',
    imageAlt:
      'Monoblock ultra-lightweight forged center-lock racing wheel rim in satin magnesium finish, high performance Michelin Cup 2 tyre mounted.',
    route: '/catalog?category=tyres-wheels',
  },
  {
    id: 'ecu-tuning',
    code: 'CATEGORY 06',
    title: 'ECU Tuning & Telematics',
    subtitle: 'OBD Dyno Maps & Data Loggers',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCQsuRGEniUf8q-0qcXsNzH8LpLhDf0s85WTsuWpEHgZVWg3o45OQXe5cg-CINup3g7QZ_PYl45CPl8fawqFMFLaz7TBrWo_C_8FfA3rueSmCs790JweAfFcHlyPyMAIez_60YXUGMpXDeVJRln-tA4xzAvDIhJt0x7j02_HtN7-r8ABAaC13XOUGzD5CuZkuY9ILVgcTOuMRwddvauQAXRsxNCXPZd8YFzYrjqP3As',
    imageAlt:
      'Automotive diagnostic telemetry screen showing dyno torque curves and live fuel-mapping graphs, surrounded by ECU hardware harness connectors.',
    route: '/catalog?category=electronics',
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: '911-gt3-rs',
    category: 'vehicle',
    badge: 'ALLOCATED IN MUMBAI',
    badgeVariant: 'secondary',
    brand: 'PORSCHE MOTORSPORT',
    metaRight: 'MY 2024',
    title: '911 GT3 RS (992)',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC5lA9DO381AL1JVOKSOLYcTpdu8IU2RFah82UBhLVTobjPDh24rpCRA-HdzQEM85N2bHiWeRp_DCm1GgBxzSGE5eHhOWiyYQFi_gd6OJHJh5blJzKcajcKdhpM_sDgfp1uPytM8nXeVL1BkTPlJeK4HGpkeOIE71brUV1NbKgQ53dYFyOjmMvWitpqX0eolIIP1dDyqD0zRUtGbJ_AMPNaTyRN_7m5VbZ0So5uZqaE',
    imageAlt:
      'Front three-quarter view of an Arctic Grey Porsche 911 GT3 RS with carbon aerodynamic wing and Weissach Package wheels, shot in a high-contrast dark studio.',
    specs: [
      { label: 'POWER', value: '518 BHP' },
      { label: 'ENGINE', value: '4.0L Boxer' },
      { label: '0-100 KM/H', value: '3.2 SEC', highlight: true },
    ],
    priceLabel: 'ATELIER PRICE',
    price: 38500000,
    primaryActionLabel: 'Inquire VIP',
    secondaryActionLabel: 'Compare',
    routeTo: '/vehicles/porsche-911-gt3-rs',
  },
  {
    id: 'bmw-m4-comp',
    category: 'vehicle',
    badge: 'AVAILABLE IN BANGALORE',
    badgeVariant: 'neutral',
    brand: 'BMW M GMBH',
    metaRight: 'MY 2024',
    title: 'M4 Competition xDrive',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB65OJTk4XBbc5fHdvb51lyxgtw6ufVMJfPqmofmMuSgV4YZHmorr7FfjoZk9Qt_rctjbA1KCR_qxVGQubhs_gI4M1r4q_VsABPZYoQ3GPUk1CqPj9ITX3SL3C_BqCezabhokpf_cjpIInOriVro9qx_DzPO_I2JXcZYXW9GNuvM5UpzQ5xBwnXGQSg5CgD4vfmIjDA7kj_NvzN6_eNAkY9njApBk4kSWogNZo-Q3fI',
    imageAlt:
      'Isle of Man Green metallic BMW M4 Competition Coupe parked in an underground modern parking lot with LED strip illumination, carbon diffuser prominent.',
    specs: [
      { label: 'POWER', value: '503 BHP' },
      { label: 'DRIVETRAIN', value: 'Twin-Turbo I6' },
      { label: '0-100 KM/H', value: '3.5 SEC', highlight: true },
    ],
    priceLabel: 'ATELIER PRICE',
    price: 15200000,
    primaryActionLabel: 'Inquire VIP',
    secondaryActionLabel: 'Compare',
    routeTo: '/catalog?category=supercars',
  },
  {
    id: 'panigale-v4-r',
    category: 'superbike',
    badge: 'TRACK HOMOLOGATED',
    badgeVariant: 'primary',
    brand: 'DUCATI CORSE',
    metaRight: 'MY 2024',
    title: 'Panigale V4 R',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCSpwvW9HZgIDDJdFDqMnXzxfeV6rHoPX0mciihkqBWEtPoklkPMTjSt0xlogC5skY2ejzo2ielwfGPjVy_eNBnjSB27AbVXkq-LSLhsiTv6WTzqf0Kp2bxlFpqkOB8ka8GXa9Jul3BiPrcPPbjLw7qCnON_33Jc-EB0Bbdcp8yP799SZ5Nt0_U2JNWD52Q2QgUECgr7gatpl-O6fHTCknBprPilBI3q-OgVPET7wth',
    imageAlt:
      'Ducati Panigale V4 R superbike in racing red livery with carbon winglets and brushed aluminum tank, side view under direct track bay spotlights.',
    specs: [
      { label: 'POWER', value: '218 BHP' },
      { label: 'DISPLACEMENT', value: '998cc V4' },
      { label: 'REDLINE', value: '16,500 RPM', highlight: true },
    ],
    priceLabel: 'ATELIER PRICE',
    price: 6990000,
    primaryActionLabel: 'Inquire VIP',
    secondaryActionLabel: 'Compare',
    routeTo: '/catalog?category=superbikes',
  },
  {
    id: 'brembo-gtr-kit',
    category: 'part',
    badge: 'IN-STOCK AIR FREIGHT',
    badgeVariant: 'neutral',
    brand: 'BREMBO RACING',
    metaRight: 'PART #BR-CCM-992',
    title: 'GT-R 6-Piston Carbon Ceramic Kit',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBf-iTXDDQ-J2npFN08NCVWrGaVPfOr90Jt0KfQuzqwcyu4gxvZwjYkLitpAl7UIrjMhbRZGb39sv0EIRW9IGRowlUyqZ5M7vxHHLDy7OmblVWNlIbfNXheF7ACtjq3BAWA2Y5kNBOienh0SOHO4WxXgalptik5fKBYqw_-TIXV87kNEcn9a4mi-SUJx5HPPTnqF9UYcvRl-8R8maw22hxls9E_6Ah31jMeFqSr7D3V',
    imageAlt:
      'Brembo GT-R 6-piston nickel-plated monobloc brake caliper mounted with carbon ceramic brake rotor in bespoke flight protective case, luxury product shot.',
    description:
      'Complete axle conversion kit with 410mm drilled carbon ceramic matrices and CNC billet calipers.',
    priceLabel: 'KIT TOTAL',
    price: 845000,
    primaryActionLabel: 'Add to Cart',
    secondaryActionLabel: 'Fitment Guide',
    routeTo: '/catalog?category=performance-accessories',
  },
  {
    id: 'akrapovic-evo-exhaust',
    category: 'part',
    badge: 'CERTIFIED ORIGINAL',
    badgeVariant: 'neutral',
    brand: 'AKRAPOVIČ LAB',
    metaRight: 'PART #AK-TI-EV92',
    title: 'Evolution Titanium Exhaust System',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZiw2hvy1lP-fRALWN69lDvKTvv8cLln6MOdOoD2-eCTHQ_AO1vhwvuiZfwfmARyE5VkbdWANWZuNoex1cj_bM8ggCmuJZ-AYGz-gwogn52rhmyJPGxWFcEJu_3sR6vLNfJC44-WKsmsSFkx7KcUjYjUrhPgo0qfyaKb_I3qfIJ3NMuqupeYOCoIR8iOq_rgcyux_QKWctAMuz6PDPAbmbZMqZlxCO5zkIVqQ5swWv',
    imageAlt:
      'Akrapovic Evolution Line titanium exhaust system with carbon tailpipes laid out on technical blueprint surface with high precision laser engravings.',
    description:
      'Full ultra-lightweight grade-5 titanium architecture. -14.2 kg weight saving, +22.4 HP gain with wireless valve control.',
    priceLabel: 'KIT TOTAL',
    price: 580000,
    primaryActionLabel: 'Add to Cart',
    secondaryActionLabel: 'Fitment Guide',
    routeTo: '/catalog?category=performance-accessories',
  },
];

export const PARTNER_MARQUES = [
  'PORSCHE',
  'FERRARI',
  'BMW M',
  'MERCEDES-AMG',
  'DUCATI',
  'BREMBO',
  'AKRAPOVIČ',
  'MICHELIN',
  'ÖHLINS',
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'vikramaditya',
    name: 'Vikramaditya Oberoi',
    vehicleAndCity: 'Porsche 911 GT3 RS • New Delhi',
    quote:
      '“Procuring my 992 GT3 RS via ApexMotors was seamless. Their concierge arranged port-clearance, delivered on a hydraulic enclosed flatbed into Delhi within 72 hours, and verified the ECU flash at the Buddh track.”',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCix7r6_MMsnRD4P4R7tSFwuQG_8_iwcf5kN3g4NVnVojCT7iEJE6rc-uhFDSr2AAGNxyT3xV8qsCbPL-wvrWBcGn-vllvh95OS1fnnVDqSfHXuvagqWqpPyox_y82VZhsctGRLxv_tIgjgYv_90RrYw2asi0b7qZJLP35S-qzpw8aeeiQuscbzi8wVog-KniR0_Z8URsPpZtgblHMuKeRfKwvsqycfIiIEkdnLl8-P',
    avatarAlt:
      'Portrait of an Indian high-net-worth supercar collector in a tailored linen suit at an automotive paddock club, subtle lighting.',
  },
  {
    id: 'kavya',
    name: 'Kavya Nambiar',
    vehicleAndCity: 'Ducati Panigale V4 S • Bengaluru',
    quote:
      '“Finding authentic Akrapovič titanium systems in India used to take months with questionable authenticity. Apex provided verified OEM barcoding, and had their master tech oversee fitment in Bangalore.”',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAqHqexqGj8arUwmaK0PtfBZCv6GdA5Ih6yc4XHYJiJ7cM6aDpF2VwBh2BJ3mPgR4iMfYn8MwNfdPZOEtHA9vZL4s26TtGY3sE49YUz2o3iK6Yt-YEHnc3hRFF3rnMOVBSGv6V6UAL_cSXU_6_4j8y_H9RenCVihLoWr7PMHKAUIsKahYBc84qhdHgIOkVVSYTYqlWWUBWBDZQyQivZrQOHFNVE3BJBVLwb5Dz6Nk7-',
    avatarAlt:
      'Portrait of a young tech founder and luxury motorcycle enthusiast wearing racing paddock jacket, professional headshot.',
  },
  {
    id: 'rohit',
    name: 'Rohit Khurana',
    vehicleAndCity: 'BMW M4 Competition • Mumbai',
    quote:
      '“The telemetry tracking on their portal is unmatched. I watched my Brembo GTR kit clear customs at Nhava Sheva step-by-step. The 120-point PDI report before handover gave total confidence.”',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCBfFFQZ5CRvGHDpvgjNGFlTNKP0fX14ywN7HKIFH99iIF59V7tcAnSmh3-D4MYLQjc0tsZsXSYCawMVdVt0qQlylNlQlRbcUPnJhvh5ny7siHZ_xxjehm2osQ92OSZdeJMriKqs9iM2TQdvUwv9lknqKu-rZx6UrvB2LhrKE5Uhsrt4Lx8CMteFtOb7RbfexFMxXKhnoP7qHAaIENiDEx-43OOIqf4QAl35J2wxfI2',
    avatarAlt:
      'Portrait of a distinguished executive and car collector with glasses smiling in a modern automotive design studio, sharp lighting.',
  },
];
