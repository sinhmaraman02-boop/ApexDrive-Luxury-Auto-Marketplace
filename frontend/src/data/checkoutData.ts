import { CartItem } from '../types/marketplace';

export const CHECKOUT_CLIENT_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD_2RlwshFG6EYpNiizuNCVbOYDA2ONvxZNVu0mk08NvSwXeEc6NJIIbGNF5O5TEQOUarQfTRoGD8bGuhDMMVieZx3bkUwcglmTOeD6FIEJmgxu5C05N1ehs3pW2yH6glPw6ekWDPbin3xz4IefDs5FWhjMj7a5OVaKVJHsCdGtjmVSIP3OaBRBCt6J5jjh1do7zskVVySbWKZ6WuQ7WIgYBULFtBLAccn8tvUHao8v';

export const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: 'akrapovic-slip-on',
    title: 'Akrapovič Slip-On Race Titanium Exhaust',
    subtitle: 'Porsche 992 GT3 Homologated',
    partCode: 'OEM PART #S-PO/TI/19',
    warrantyLabel: '2-YR WARRANTY',
    unitPrice: 675000,
    quantity: 1,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwX3CKli-5H0ycweL1yZGsSOImgO8o1gFyG_KJxD2Zp3-yfb3N4JzAc0t4Vn6AbS0RP3A82EAb6JFhvrFvYsUPhskQtxX36fUMTsKiU-BjzSlLoprCJ9gh15Y7CunXIkjB5qomb1rxgkXE5e7_E0-oIj59SyFyKQmsUEMc8jsQ1-2pBRoyGpTN5WVOKC8_t0iNPQvpcBIUtE5WDIZCeUDB8GpoU9CHBBZJiNOzJfhx',
    imageAlt:
      'High precision studio product shot of Akrapovic titanium slip-on race exhaust system with polished titanium dual tips for Porsche 992 GT3 resting on sleek black carbon fiber platform with subtle electric blue rim lighting',
  },
  {
    id: 'brembo-rotors',
    title: 'Brembo Carbon Ceramic Rotors & Pad Set',
    subtitle: '410mm Front Axle Assembly',
    partCode: 'BREMBO RACING #CCM-41',
    warrantyLabel: '2-YR WARRANTY',
    unitPrice: 545000,
    quantity: 1,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBvTVwgrHWKDePAk2hfYDuVR9yXRX1Enenf6G63l4I7IHCm6aB9CtbkZt5eX_w6bia37tNOiT0XXEKc8e5hgjcy-cnu03k8nj8UBYWvEvdS5aqVLsV3jPCTN7xstzfE57nOAcwkKPh7lS2yuGbz_CIAyD_jVD8ezXnCyhbWIw_UnX4T6VRewjyDUlzf8weARMKSnXWVlp0JBMVRaZccZjQkb2Nu7jZONGMpulLmT0fQ',
    imageAlt:
      'Cinematic studio shot of Brembo carbon ceramic brake discs with high-performance cross-drilled cooling vents and carbon composite weave texture illuminated with cool cyan ambient studio spotlights',
  },
  {
    id: 'apex-obd-logger',
    title: 'Apex Pro OBD-II Bluetooth Telematics Logger',
    subtitle: 'Real-Time CAN-Bus Telemetry Node',
    partCode: 'APEX LABS #TLM-09',
    warrantyLabel: 'LIFETIME FIRMWARE',
    unitPrice: 78000,
    quantity: 1,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqdrYkMAx9aUgZCIou6CYTcsoX6gmmBL8BFcvti-IYc4hioxxBGRhA1qw7MCMQlFan_IdJcx7wBG5aUqO63Bx0TvKb3LYRiu3fQ2GoZeknTbbmsvAibjmQE8ARJvzdCIBMMKBH85LlU3mTi5olJEYeFj5DMKBd-VjwMrkou9mg25NlfXOYAwlgfnTzsSnGxLCshsaJWzdQ8GY9aa8ofU6NovmRAxVxxVF84XRdElge',
    imageAlt:
      'High tech automotive telematics Bluetooth OBD-II device machined from anodized black billet aluminum with glowing LED telemetry indicators against matte dark carbon backdrop',
  },
];

export const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / QR', icon: 'qr_code_2' },
  { id: 'netbanking', label: 'NETBANKING', icon: 'account_balance' },
  { id: 'cards', label: 'LUXURY CARDS', icon: 'credit_card' },
  { id: 'escrow', label: 'ESCROW / FINANCE', icon: 'handshake' },
] as const;

export const CLEARING_INSTITUTIONS = [
  'HDFC BANK',
  'ICICI WEALTH',
  'AXIS BURGUNDY',
  'AMEX CENTURION',
];
