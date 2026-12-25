export const BAKERY_INFO = {
  name: 'Starlight Plum Cakes',
  shortName: 'Starlight',
  tagline: 'Nordic Festive Bakery',
  whatsappNumber: '919876543210',
  phoneDisplay: '+91 98765 43210',
  email: 'hello@starlightplumcakes.in',
  address: '14 Hearthstone Lane, Indiranagar, Bengaluru 560038',
  hours: 'Open Daily · 9:00 AM – 9:30 PM',
  eveHours: 'Dec 24 Pickup until 11:00 PM',
};

export const CATEGORIES = [
  { id: 'all', label: 'All Items' },
  { id: 'signature', label: 'Signature Cakes' },
  { id: 'alcohol-free', label: 'Alcohol-Free' },
  { id: 'hamper', label: 'Gift Hampers' },
];

export const PRODUCTS = [
  {
    id: 'classic-rich-plum',
    sku: 'NO. 01',
    name: 'Classic Rich Plum',
    category: 'signature',
    badge: 'Bestseller',
    badgeTone: 'red',
    image: '/images/classic-rich-plum.png',
    surfaceTone: 'bg-[#FDF2F3]',
    accentText: 'text-[#C81E2B]',
    iconName: 'cake',
    tagline: '90-day steeped raisins, Medjool dates, ruby cherries & Ceylon cinnamon.',
    tags: ['Aged 90 Days', 'Moist Crumb', 'Spiced'],
    prices: { '500g': 690, '1kg': 1290 },
  },
  {
    id: 'royal-nut-loaded',
    sku: 'NO. 02',
    name: 'Royal Nut-Loaded Plum',
    category: 'signature',
    badge: 'Chef Pick',
    badgeTone: 'pine',
    image: '/images/royal-nut-loaded.png',
    surfaceTone: 'bg-[#ECF4F1]',
    accentText: 'text-[#1B4D3E]',
    iconName: 'sparkles',
    tagline: 'Loaded with butter-roasted cashews, Kashmiri almonds, walnuts & dried figs.',
    tags: ['Extra Nuts', 'Amber Glaze', 'Festive Tin'],
    prices: { '500g': 850, '1kg': 1620 },
  },
  {
    id: 'family-non-alcoholic',
    sku: 'NO. 03',
    name: 'Family Non-Alcoholic Plum',
    category: 'alcohol-free',
    badge: 'Alcohol-Free',
    badgeTone: 'pine',
    image: '/images/family-non-alcoholic.png',
    surfaceTone: 'bg-[#F0F7F4]',
    accentText: 'text-[#1B4D3E]',
    iconName: 'leaf',
    tagline: 'Fresh blood-orange juice, spiced grape reduction & pure vanilla bean pods.',
    tags: ['Kid-Friendly', 'Citrus Zest', 'Soft Slice'],
    prices: { '500g': 620, '1kg': 1150 },
  },
  {
    id: 'spiced-orange-walnut',
    sku: 'NO. 04',
    name: 'Candied Orange & Walnut',
    category: 'alcohol-free',
    badge: 'Limited Batch',
    badgeTone: 'red',
    image: '/images/spiced-orange-walnut.png',
    surfaceTone: 'bg-[#FFF5EE]',
    accentText: 'text-[#B45309]',
    iconName: 'flame',
    tagline: 'Zesty Seville orange peel, toasted walnut crunch & zero artificial essence.',
    tags: ['Alcohol-Free', 'Bright Aroma', 'Small Batch'],
    prices: { '500g': 740, '1kg': 1380 },
  },
  {
    id: 'nordic-duo-hamper',
    sku: 'NO. 05',
    name: 'Nordic Celebration Hamper',
    category: 'hamper',
    badge: 'Save 15%',
    badgeTone: 'red',
    image: '/images/nordic-duo-hamper.png',
    surfaceTone: 'bg-[#F9F1F2]',
    accentText: 'text-[#C81E2B]',
    iconName: 'gift',
    tagline: '1 Classic Rich Plum + spiced shortbread tin + cranberry wax-sealed wish card.',
    tags: ['Gift Boxed', 'Shortbread Tin', 'Free Card'],
    prices: { '500g': 1190, '1kg': 1750 },
  },
  {
    id: 'office-gifting-box',
    sku: 'NO. 06',
    name: 'Royal Keepsake Gift Tin',
    category: 'hamper',
    badge: 'Corporate Ready',
    badgeTone: 'pine',
    image: '/images/office-gifting-box.png',
    surfaceTone: 'bg-[#EEF3F2]',
    accentText: 'text-[#1B4D3E]',
    iconName: 'package',
    tagline: 'Royal Nut-Loaded cake presented in a brushed keepsake tin with ribbon tote.',
    tags: ['Airtight Tin', 'Ribbon Tote', 'Ready to Gift'],
    prices: { '500g': 1080, '1kg': 1850 },
  },
];

export const INGREDIENTS = [
  'Nashik Black Raisins',
  'Golden Sultanas',
  'Himachal Candied Cherries',
  'Medjool Dates & Figs',
  'Butter-Roasted Cashews',
  'Whole Kashmiri Almonds',
  'Stone-Ground Ceylon Cinnamon',
  'Malabar Cloves & Nutmeg',
  'Dark Caramelized Cane Sugar',
  'Pure Cultured Butter',
  'Fresh Blood-Orange Zest',
  'Zero Artificial Essence',
];

export const FAQS = [
  {
    q: 'How long do the plum cakes stay fresh?',
    a: 'Sealed inside our tin or ribbon box, our plum cakes stay rich and moist for 3 to 4 weeks at cool room temperature—and the spiced flavour actually deepens with time.',
  },
  {
    q: 'Do you offer 100% alcohol-free plum cakes?',
    a: 'Yes! Both the Family Non-Alcoholic Plum and Candied Orange & Walnut loaves are steeped solely in fresh citrus juice, spiced grape reduction, and real vanilla pods.',
  },
  {
    q: 'When can I get Christmas Eve delivery?',
    a: 'We dispatch freshly glazed loaves daily between 11:00 AM and 7:00 PM across Bengaluru, with extended store pickup on December 24 until 11:00 PM.',
  },
  {
    q: 'Can I include a personalized gift note?',
    a: 'Yes—add your message inside the Cart Drawer and we will hand-write it onto a complimentary cream cotton card sealed inside your order.',
  },
];

export const TIN_UPGRADE_PRICE = 220;

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}
