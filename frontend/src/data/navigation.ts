export const APEX_BRAND_ASSETS = {
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBpHYypvOZMFkKklZJK73xxwwf_mmN6I63yej92fRW_ui0-R8QDoXDAq5-5xQk22BIhd-GM_bqQwjzSDgwQGkI3i-DRUSgGfQa06yWzw-ZADWb-gFywFn-PD2XHUrWnAqbrkQLV5HR1Ds9bzTSEMl9cyOqSqAhaPyfbkGX0qELb5AaAsCkD4epz9xA7aLVOD5GP__n9gdZxhUCKsrg_8kXRZIvYroQyP_rdBGumGHGfag',
  profileAvatarUrl:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBpjO8RvnfMGjXXYGKlM915Yywx3R5N9QOqkN5nap3iPI7ZFkyn7Lh9dVH0J7_2cERgGgA8VsW3ZMkZ_XeZFOyV8xJeJ4kWC_EWit89uF5vyyxMcuN7SRCKhwiIWXkog-cvuNJpJWsnYtUFyzjKnsyUx-KO5NcdtM3Wcz9YdeWrcolVhJ1IMQcznc_Q0kOZg1n78ADfxTolB18VKJtdfU5CLwAxdVUk86yoC4YP1kU6',
};

export interface NavLinkItem {
  label: string;
  to: string;
  matchPaths?: string[];
}

export const PRIMARY_NAV_ITEMS: NavLinkItem[] = [
  { label: 'Showroom', to: '/', matchPaths: ['/', '/showroom'] },
  { label: 'Superbikes', to: '/catalog?category=superbikes', matchPaths: ['/superbikes'] },
  { label: 'OEM Spare Parts', to: '/catalog?category=oem-spare-parts', matchPaths: ['/oem-spare-parts'] },
  {
    label: 'Performance Accessories',
    to: '/catalog?category=performance-accessories',
    matchPaths: ['/performance-accessories'],
  },
  { label: 'Tyres & Wheels', to: '/catalog?category=tyres-wheels', matchPaths: ['/tyres-wheels'] },
  { label: 'Electronics', to: '/catalog?category=electronics', matchPaths: ['/electronics'] },
];

export const FOOTER_SHOWROOM_LINKS = [
  { label: 'Hypercars & Supercars', to: '/catalog?category=supercars' },
  { label: 'Grand Tourers & Coupés', to: '/catalog?category=supercars' },
  { label: 'Track Superbikes', to: '/catalog?category=superbikes' },
  { label: 'Performance Electric', to: '/catalog' },
  { label: 'Pre-Owned Certified Marque', to: '/catalog' },
  { label: 'Bespoke Commission Studio', to: '/vehicles/porsche-911-gt3-rs' },
];

export const FOOTER_CONCIERGE_LINKS = [
  { label: '24/7 Apex Black Dispatch', to: '/checkout' },
  { label: 'Air-Freight Telemetry Tracking', to: '/checkout' },
  { label: 'White-Glove Flatbed Logistics', to: '/checkout' },
  { label: 'Authorized Service Dynos', to: '/catalog' },
  { label: 'Nürburgring Spec Tuning Desk', to: '/vehicles/porsche-911-gt3-rs' },
  { label: 'Customs Clearance & Duties', to: '/checkout' },
];

export const CERTIFIED_PARTNERS_LIST = [
  'Porsche Motorsport Tier-1',
  'Brembo Carbon-Ceramic Elite',
  'Akrapovič Titanium Tech Partner',
  'Öhlins Racing Distribution',
  'Michelin Motorsport India',
  'Motul 300V Factory Line Partner',
];
