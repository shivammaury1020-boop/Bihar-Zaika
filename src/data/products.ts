export type CategorySlug =
  | 'all'
  | 'thekua'
  | 'mathari'
  | 'sattu'
  | 'petha'
  | 'snacks'
  | 'festival';

export interface PackSizeOption {
  id: string;
  label: string;
  demoPrice: number;
}

export interface ProductGalleryItem {
  url: string;
  caption: string;
}

export interface Product {
  id: string;
  name: string;
  categorySlug: Exclude<CategorySlug, 'all'>;
  categoryName: string;
  shortDescription: string;
  fullDescription: string;
  culturalContext: string;
  servingNotes: string;
  image: string;
  gallery: ProductGalleryItem[];
  packSizes: PackSizeOption[];
  isBestseller: boolean;
  isFestivalSpecial: boolean;
  highlightTag: string;
}

export interface CategoryInfo {
  slug: Exclude<CategorySlug, 'all'>;
  name: string;
  fullName: string;
  description: string;
  image: string;
}

export interface FestivalCollectionItem {
  id: string;
  title: string;
  occasion: string;
  description: string;
  demoPriceLabel: string;
  image: string;
  linkedProductId: string;
}

export const BRAND_INFO = {
  name: 'Bihar Zaika',
  tagline: 'Bihar Ka Asli Swad',
  category: 'Traditional Indian Food & Grocery',
  instagramHandle: '@bihar_zaika_26',
  instagramUrl: 'https://www.instagram.com/bihar_zaika_26/',
  phoneDisplay: '+91 7410849230',
  whatsappNumber: '917410849230',
  announcement: 'Experience the Authentic Taste of Bihar',
  demoDisclaimer:
    'All displayed prices and shipping charges are sample demo figures for preview purposes until confirmed by Bihar Zaika.',
} as const;

export const IMAGE_ASSETS = {
  heroSpread: '/src/assets/images/bihar_zaika_hero_spread_1796537388977.jpg',
  thekua: '/src/assets/images/desi_ghee_thekua_1796537391581.jpg',
  mathari: '/src/assets/images/traditional_mathari_1796537392089.jpg',
  sattu: '/src/assets/images/roasted_sattu_drink_1796537394486.jpg',
  petha: '/src/assets/images/kesar_petha_special_1796537395634.jpg',
  hamper: '/src/assets/images/bihar_festival_hamper_1796537398958.jpg',
} as const;

export const PRODUCT_CATEGORIES: CategoryInfo[] = [
  {
    slug: 'thekua',
    name: 'Thekua',
    fullName: 'Desi Ghee Thekua',
    description:
      'Iconic Bihari sweet preparation featuring traditional wooden mould impressions and rich caramel tones.',
    image: IMAGE_ASSETS.thekua,
  },
  {
    slug: 'mathari',
    name: 'Mathari',
    fullName: 'Traditional Mathari',
    description:
      'Crisp, flaky layered savory snacks enjoyed alongside evening tea and festive family gatherings.',
    image: IMAGE_ASSETS.mathari,
  },
  {
    slug: 'sattu',
    name: 'Sattu',
    fullName: 'Sattu Drink',
    description:
      'A staple of Bihari culinary heritage prepared for refreshing savory or sweet traditional beverages.',
    image: IMAGE_ASSETS.sattu,
  },
  {
    slug: 'petha',
    name: 'Petha',
    fullName: 'Petha',
    description:
      'Classic translucent traditional confections celebrated for their delicate texture and festive appeal.',
    image: IMAGE_ASSETS.petha,
  },
  {
    slug: 'snacks',
    name: 'Traditional Snacks',
    fullName: 'Traditional Bihari Snacks',
    description:
      'Everyday and celebratory regional munchies bringing the familiar warmth of Bihari kitchens to your table.',
    image: IMAGE_ASSETS.heroSpread,
  },
  {
    slug: 'festival',
    name: 'Festival Specials',
    fullName: 'Festival Special Products',
    description:
      'Thoughtfully curated assortments and gift boxes designed for Chhath Puja, Diwali, and family milestones.',
    image: IMAGE_ASSETS.hamper,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'desi-ghee-thekua',
    name: 'Desi Ghee Thekua',
    categorySlug: 'thekua',
    categoryName: 'Desi Ghee Thekua',
    shortDescription:
      'Traditional Bihari sweet snack embossed with classic floral motifs, celebrated across households and festivals.',
    fullDescription:
      'Desi Ghee Thekua is one of the most beloved culinary emblems of Bihar. Shaped with traditional patterned impressions, this classic sweet snack carries the comforting aroma and crisp-yet-tender bite cherished during festive occasions and everyday hospitality alike. Note: Product specifications and pricing shown here are sample demo details subject to confirmation by Bihar Zaika.',
    culturalContext:
      'Revered across Bihar as an indispensable part of regional hospitality, festive offerings, and family journeys.',
    servingNotes:
      'Enjoy at room temperature with evening chai or present as part of a traditional festive platter.',
    image: IMAGE_ASSETS.thekua,
    gallery: [
      {
        url: IMAGE_ASSETS.thekua,
        caption: 'Desi Ghee Thekua with traditional floral relief pattern',
      },
      {
        url: IMAGE_ASSETS.heroSpread,
        caption: 'Served as part of a traditional Bihari thali presentation',
      },
      {
        url: IMAGE_ASSETS.hamper,
        caption: 'Available in curated festive gift box selections',
      },
    ],
    packSizes: [
      { id: '250g', label: '250g Pack', demoPrice: 180 },
      { id: '500g', label: '500g Pack', demoPrice: 340 },
      { id: '1kg', label: '1kg Family Pack', demoPrice: 650 },
    ],
    isBestseller: true,
    isFestivalSpecial: true,
    highlightTag: 'Signature Heritage',
  },
  {
    id: 'traditional-mathari',
    name: 'Traditional Mathari',
    categorySlug: 'mathari',
    categoryName: 'Traditional Mathari',
    shortDescription:
      'Flaky, golden savory layers seasoned in the classic North and East Indian tea-time tradition.',
    fullDescription:
      'Our Traditional Mathari celebrates the art of slow-cooked, flaky savory snacking. With crisp layers and familiar traditional seasoning, it pairs effortlessly with hot masala chai, tangy pickles, or festive snack platters. Note: Product details and pricing are sample demo configurations.',
    culturalContext:
      'A timeless staple in Indian snack jars, welcoming guests with warmth and savory crunch.',
    servingNotes:
      'Pair with hot tea, mango pickle, or serve alongside sweet snacks for a balanced platter.',
    image: IMAGE_ASSETS.mathari,
    gallery: [
      {
        url: IMAGE_ASSETS.mathari,
        caption: 'Layered flaky Traditional Mathari in a brass bowl',
      },
      {
        url: IMAGE_ASSETS.heroSpread,
        caption: 'Plated alongside traditional Bihari specialties',
      },
      {
        url: IMAGE_ASSETS.hamper,
        caption: 'Featured inside our festive celebration assortments',
      },
    ],
    packSizes: [
      { id: '250g', label: '250g Pack', demoPrice: 150 },
      { id: '500g', label: '500g Pack', demoPrice: 280 },
      { id: '1kg', label: '1kg Jar Pack', demoPrice: 520 },
    ],
    isBestseller: true,
    isFestivalSpecial: false,
    highlightTag: 'Tea-Time Classic',
  },
  {
    id: 'sattu-drink',
    name: 'Sattu Drink',
    categorySlug: 'sattu',
    categoryName: 'Sattu Drink',
    shortDescription:
      'Authentic Bihari roasted gram flour beverage base for traditional savory or sweet sharbat preparations.',
    fullDescription:
      'Sattu occupies a proud place at the heart of Bihari food culture. Whether whisked with chilled water, lemon, mint, and roasted spices for a savory refresher or prepared sweet, Sattu Drink brings an unmistakable regional flavour to your kitchen. Note: Displayed prices and pack configurations are sample demo values.',
    culturalContext:
      'Known across Bihar as the quintessential regional refreshment and culinary companion through every season.',
    servingNotes:
      'Mix with chilled water; customize with lemon juice, fresh mint, and a pinch of black salt, or enjoy sweet with jaggery.',
    image: IMAGE_ASSETS.sattu,
    gallery: [
      {
        url: IMAGE_ASSETS.sattu,
        caption: 'Traditional Sattu Drink served in earthen kulhad cups',
      },
      {
        url: IMAGE_ASSETS.heroSpread,
        caption: 'Classic Bihari platter pairing Sattu with Thekua and Mathari',
      },
    ],
    packSizes: [
      { id: '250g', label: '250g Pouch', demoPrice: 140 },
      { id: '500g', label: '500g Pouch', demoPrice: 260 },
      { id: '1kg', label: '1kg Value Pack', demoPrice: 490 },
    ],
    isBestseller: true,
    isFestivalSpecial: false,
    highlightTag: 'Regional Staple',
  },
  {
    id: 'petha-special',
    name: 'Petha Special',
    categorySlug: 'petha',
    categoryName: 'Petha',
    shortDescription:
      'Delicate translucent sweet cubes presented with a festive touch for celebrations and gifting.',
    fullDescription:
      'Petha Special offers the classic crystalline bite and gentle sweetness that has delighted traditional Indian sweet lovers for generations. Ideal for family dessert platters, festive offerings, and warm hospitality. Note: Pricing and pack options are sample demo representations.',
    culturalContext:
      'A beloved traditional sweet enjoyed across Indian households during auspicious gatherings and family visits.',
    servingNotes:
      'Serve chilled or at room temperature on a brass platter for festive occasions.',
    image: IMAGE_ASSETS.petha,
    gallery: [
      {
        url: IMAGE_ASSETS.petha,
        caption: 'Translucent Petha Special cubes arranged on an ornate brass plate',
      },
      {
        url: IMAGE_ASSETS.heroSpread,
        caption: 'Presented as part of the signature Bihar Zaika spread',
      },
      {
        url: IMAGE_ASSETS.hamper,
        caption: 'Included in festive gift hamper selections',
      },
    ],
    packSizes: [
      { id: '400g', label: '400g Box', demoPrice: 220 },
      { id: '800g', label: '800g Family Box', demoPrice: 410 },
    ],
    isBestseller: true,
    isFestivalSpecial: true,
    highlightTag: 'Festive Sweet',
  },
  {
    id: 'traditional-snack-box',
    name: 'Traditional Snack Box',
    categorySlug: 'snacks',
    categoryName: 'Traditional Bihari Snacks',
    shortDescription:
      'A curated assortment bringing together favourite sweet and savory Bihari flavours in one box.',
    fullDescription:
      'Designed for families and first-time explorers of Bihari cuisine, the Traditional Snack Box combines signature snacks from Bihar Zaika into a convenient tasting collection. Perfect for hosting guests, weekend tea-time, or sending a taste of home to loved ones. Note: All prices and contents shown are sample demo configurations.',
    culturalContext:
      'Inspired by the generous multi-dish hospitality of traditional Bihari homes.',
    servingNotes:
      'Ideal for sharing at family gatherings, office tea breaks, or housewarming celebrations.',
    image: IMAGE_ASSETS.heroSpread,
    gallery: [
      {
        url: IMAGE_ASSETS.heroSpread,
        caption: 'Assorted Bihari delicacies featured in the Traditional Snack Box',
      },
      {
        url: IMAGE_ASSETS.thekua,
        caption: 'Includes traditional Thekua selections',
      },
      {
        url: IMAGE_ASSETS.mathari,
        caption: 'Paired with crisp savory Mathari',
      },
    ],
    packSizes: [
      { id: '500g', label: 'Assorted 500g Box', demoPrice: 390 },
      { id: '1kg', label: 'Assorted 1kg Family Box', demoPrice: 740 },
    ],
    isBestseller: true,
    isFestivalSpecial: true,
    highlightTag: 'Curated Assortment',
  },
  {
    id: 'bihar-special-food-hamper',
    name: 'Bihar Special Food Hamper',
    categorySlug: 'festival',
    categoryName: 'Festival Special Products',
    shortDescription:
      'Luxury heritage gift hamper uniting Desi Ghee Thekua, Mathari, Petha, and traditional Bihari snacks.',
    fullDescription:
      'Presented in a royal maroon and gold-accented keepsake presentation style, the Bihar Special Food Hamper is crafted for festive gifting during Chhath Puja, Diwali, weddings, and corporate occasions. Share the authentic culinary heritage of Bihar with friends, family, and colleagues. Note: Price and hamper weights are sample demo figures.',
    culturalContext:
      'Celebrates the Indian tradition of gifting traditional sweets and savory delicacies during auspicious seasons.',
    servingNotes:
      'Ready for festive gifting, family celebrations, and bulk celebratory orders.',
    image: IMAGE_ASSETS.hamper,
    gallery: [
      {
        url: IMAGE_ASSETS.hamper,
        caption: 'Royal maroon and gold presentation hamper with assorted compartments',
      },
      {
        url: IMAGE_ASSETS.thekua,
        caption: 'Features Desi Ghee Thekua centerpiece',
      },
      {
        url: IMAGE_ASSETS.petha,
        caption: 'Paired with festive Petha Special',
      },
    ],
    packSizes: [
      { id: '800g', label: 'Classic Gift Box (800g)', demoPrice: 690 },
      { id: '1500g', label: 'Royal Festive Hamper (1.5kg)', demoPrice: 1250 },
    ],
    isBestseller: true,
    isFestivalSpecial: true,
    highlightTag: 'Festive Gifting',
  },
];

export const FESTIVAL_COLLECTIONS: FestivalCollectionItem[] = [
  {
    id: 'diwali-gift-hampers',
    title: 'Diwali Gift Hampers',
    occasion: 'Festival of Lights',
    description:
      'Elegant festive boxes filled with traditional sweets and savory Bihari delicacies for families, friends, and corporate gifting.',
    demoPriceLabel: 'From ₹690 (Demo Price)',
    image: IMAGE_ASSETS.hamper,
    linkedProductId: 'bihar-special-food-hamper',
  },
  {
    id: 'chhath-puja-specials',
    title: 'Chhath Puja Specials',
    occasion: 'Sacred Heritage Tradition',
    description:
      'Celebrate Bihar’s most cherished festival with traditional Desi Ghee Thekua and authentic regional preparations.',
    demoPriceLabel: 'From ₹180 (Demo Price)',
    image: IMAGE_ASSETS.thekua,
    linkedProductId: 'desi-ghee-thekua',
  },
  {
    id: 'traditional-snack-boxes',
    title: 'Traditional Snack Boxes',
    occasion: 'Hospitality & Gifting',
    description:
      'Balanced sweet and savory assortments designed for hosting guests and sharing the flavours of Bihar.',
    demoPriceLabel: 'From ₹390 (Demo Price)',
    image: IMAGE_ASSETS.heroSpread,
    linkedProductId: 'traditional-snack-box',
  },
  {
    id: 'family-celebration-packs',
    title: 'Family Celebration Packs',
    occasion: 'Gatherings & Milestones',
    description:
      'Generous family-sized combinations of Mathari, Petha Special, and Thekua for joyful occasions at home.',
    demoPriceLabel: 'From ₹410 (Demo Price)',
    image: IMAGE_ASSETS.petha,
    linkedProductId: 'petha-special',
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    id: 'traditional-flavours',
    title: 'Traditional Bihari Flavours',
    description:
      'Rooted in the culinary heritage of Bihar, bringing beloved regional classics like Thekua and Sattu to your table.',
  },
  {
    id: 'variety-of-products',
    title: 'Variety of Food Products',
    description:
      'From sweet Desi Ghee Thekua and translucent Petha to flaky savory Mathari and refreshing Sattu Drink.',
  },
  {
    id: 'convenient-ordering',
    title: 'Convenient Ordering',
    description:
      'Browse pack options online and place your order or enquiry directly with our team via WhatsApp.',
  },
  {
    id: 'festival-collections',
    title: 'Special Festival Collections',
    description:
      'Thoughtfully arranged gift hampers and celebration boxes tailored for Chhath Puja, Diwali, and family occasions.',
  },
] as const;
