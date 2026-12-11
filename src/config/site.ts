export const SITE = {
  brandName: 'Grorock',
  tagline: 'Horticultural Rockwool',
  fullTitle: 'Grorock | Horticultural Rockwool Growing Media (India & Worldwide)',
  description:
    'Grorock is an India-based horticultural Rockwool growing-media brand supplying starter plugs, starter cubes, grow blocks, grow slabs, and custom-converted formats for modern agriculture, hydroponics, and commercial greenhouses.',
  email: 'info.grorock@gmail.com',
  country: 'India',
  url: 'https://www.grorock.com',
  defaultOgImage: '/images/brand/grorock-og-default.png',
  formAction: 'https://formsubmit.co/info.grorock@gmail.com',
  formAjaxAction: 'https://formsubmit.co/ajax/info.grorock@gmail.com',
  cataloguePdfUrl: '/downloads/grorock-product-catalogue.pdf',
  tdsPdfUrl: '/downloads/grorock-technical-data-sheet.pdf',
} as const;

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Grorock', href: '/about/' },
  {
    label: 'Products',
    href: '/products/',
    children: [
      { label: 'All Products Overview', href: '/products/' },
      { label: 'Rockwool Starter Plugs', href: '/products/rockwool-starter-plugs/' },
      { label: 'Rockwool Starter Cubes', href: '/products/rockwool-starter-cubes/' },
      { label: 'Rockwool Grow Blocks', href: '/products/rockwool-grow-blocks/' },
      { label: 'Rockwool Grow Slabs', href: '/products/rockwool-grow-slabs/' },
      { label: 'Custom Rockwool Products', href: '/products/custom-rockwool-products/' },
    ],
  },
  { label: 'Crop Applications', href: '/crop-applications/' },
  {
    label: 'Growing Guides',
    href: '/how-to-use-rockwool/',
    children: [
      { label: 'Hydroponic Systems', href: '/hydroponic-systems/' },
      { label: 'How to Use Rockwool', href: '/how-to-use-rockwool/' },
      { label: 'Rockwool vs Cocopeat', href: '/rockwool-vs-cocopeat/' },
      { label: 'Technical Specifications', href: '/technical-specifications/' },
      { label: 'Product Catalogue (PDF)', href: '/product-catalogue/' },
    ],
  },
  {
    label: 'Resources',
    href: '/resources/',
    children: [
      { label: 'All Articles & Guides', href: '/resources/' },
      { label: 'FAQs', href: '/faqs/' },
    ],
  },
  { label: 'Contact Us', href: '/contact/' },
];

export const FOOTER_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Grorock', href: '/about/' },
  { label: 'Hydroponic Systems', href: '/hydroponic-systems/' },
  { label: 'How to Use Rockwool', href: '/how-to-use-rockwool/' },
  { label: 'Rockwool vs Cocopeat', href: '/rockwool-vs-cocopeat/' },
  { label: 'Technical Specifications', href: '/technical-specifications/' },
  { label: 'Product Catalogue', href: '/product-catalogue/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'FAQs', href: '/faqs/' },
  { label: 'Contact Us', href: '/contact/' },
  { label: 'Request a Quote', href: '/request-a-quote/' },
];
