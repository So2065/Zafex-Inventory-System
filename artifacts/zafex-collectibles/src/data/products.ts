export type ProductCategory =
  | 'Medieval Clothing'
  | 'Chainmail'
  | 'Plate Armor'
  | 'Weapons'
  | 'Armor Sets'
  | 'LARP & Fantasy'
  | 'Accessories'
  | 'Camp & Event Gear'
  | 'Featured Collections';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  description?: string;
  isFeatured?: boolean;
  isNew?: boolean;
}

export const PRODUCTS: Product[] = [
  // Medieval Clothing
  { id: 'mc-1', name: 'Elite Leather Gambeson', category: 'Medieval Clothing', price: 16000, image: '/images/1781973338799_chainmail_and_armour_.jpeg' },
  { id: 'mc-2', name: 'Classic Padded Cotton Gambeson', category: 'Medieval Clothing', price: 9500, image: '/images/gambeson.png' },
  { id: 'mc-3', name: 'Viking Merchant Tunic', category: 'Medieval Clothing', price: 4000, image: '/images/viking-tunic.png' },
  { id: 'mc-4', name: 'Ranger Hooded Wool Cloak', category: 'Medieval Clothing', price: 7000, image: '/images/cloak-and-caps.png' },
  { id: 'mc-5', name: 'Noble Brocade Doublet', category: 'Medieval Clothing', price: 10500, image: '' },
  { id: 'mc-6', name: 'Medieval Duchess Gown', category: 'Medieval Clothing', price: 10000, image: '/images/1781973392758_gown.jpeg' },
  { id: 'mc-7', name: 'Crusader Cross Tabard', category: 'Medieval Clothing', price: 3700, image: '/images/tamplar-crusader-shields.png' },
  
  // Chainmail
  { id: 'cm-1', name: 'Riveted Chainmail Hauberk', category: 'Chainmail', price: 15500, image: '/images/chainmail-shirt.png', isFeatured: true },
  { id: 'cm-2', name: 'Steel Chainmail Coif', category: 'Chainmail', price: 6500, image: '/images/chainmail-coif.png' },
  { id: 'cm-3', name: 'Chainmail Chausses Leg Armor', category: 'Chainmail', price: 12000, image: '/images/chainmail-leggings.png' },
  { id: 'cm-4', name: 'Loose Chainmail Rings Kit', category: 'Chainmail', price: 2400, image: '/images/chainmail-accessories.png' },
  { id: 'cm-5', name: 'Chainmail Aventail', category: 'Chainmail', price: 5000, image: '/images/chainmail-aventails.png' },
  
  // Plate Armor
  { id: 'pa-1', name: 'Gothic Fluted Steel Breastplate', category: 'Plate Armor', price: 20000, image: '/images/breastplates.png' },
  { id: 'pa-2', name: 'Steel Barbuta Helmet', category: 'Plate Armor', price: 14500, image: '/images/norman-helmet.png' },
  { id: 'pa-3', name: 'Milanese Full Cuirass', category: 'Plate Armor', price: 32000, image: '/images/full-body-armor.png' },
  { id: 'pa-4', name: 'Knightly Hourglass Gauntlets', category: 'Plate Armor', price: 9500, image: '/images/arm-armor.png' },
  { id: 'pa-5', name: 'Elven Leaf Steel Bracers', category: 'Plate Armor', price: 5600, image: '/images/leather-bracer.png' },
  { id: 'pa-6', name: 'Gothic Greaves & Poleyns', category: 'Plate Armor', price: 13000, image: '/images/leg-armor.png' },
  { id: 'pa-7', name: 'Steel Tassets & Fauld', category: 'Plate Armor', price: 9000, image: '/images/shoulder-armor.png' },
  
  // Weapons
  { id: 'wp-1', name: 'Knightly Arming Sword', category: 'Weapons', price: 18500, image: '/images/sword.png', isFeatured: true },
  { id: 'wp-2', name: 'Viking Round Shield with Steel Boss', category: 'Weapons', price: 9500, image: '/images/round-shields.png' },
  { id: 'wp-3', name: 'Viking Bearded Broadaxe', category: 'Weapons', price: 7200, image: '/images/axe.png' },
  { id: 'wp-4', name: 'German Flanged Steel Mace', category: 'Weapons', price: 8000, image: '/images/hammers.png' },

  // Armor Sets
  { id: 'as-1', name: 'Gothic High Knight Full Armor Set', category: 'Armor Sets', price: 105000, image: '/images/full-body-armor.png', isFeatured: true },
  { id: 'as-2', name: 'Crusader Templar Knight Set', category: 'Armor Sets', price: 120000, image: '/images/tamplar-crusader-shields.png' },
  { id: 'as-3', name: 'Shadow Elven Rogue Leather Set', category: 'Armor Sets', price: 95000, image: '/images/leather-armor-set.png' },
  { id: 'as-4', name: 'Zafs Royal Guards Custom Set', category: 'Armor Sets', price: 150000, image: '/images/leather-breastplates.png' },

  // LARP & Fantasy
  { id: 'lf-1', name: 'Valkyrie LARP Foam Sword', category: 'LARP & Fantasy', price: 8000, image: '/images/sword.png' },
  { id: 'lf-2', name: 'Foam LARP Longsword', category: 'LARP & Fantasy', price: 6500, image: '/images/spears.png' },
  { id: 'lf-3', name: 'Foam Battle Axe', category: 'LARP & Fantasy', price: 5600, image: '/images/axes.png' },
  { id: 'lf-4', name: 'Royal Lion Foam Heater Shield', category: 'LARP & Fantasy', price: 6500, image: '/images/viking-shield.png' },

  // Accessories
  { id: 'ac-1', name: 'Embossed Leather Ranger Belt', category: 'Accessories', price: 3900, image: '/images/leather-belt.png' },
  { id: 'ac-2', name: 'Carved Drinking Horn & Stand', category: 'Accessories', price: 3200, image: '/images/drinking-horn.png' },
  { id: 'ac-3', name: 'Sterling Silver Thor\'s Hammer Pendant', category: 'Accessories', price: 2000, image: '/images/horn-mug.png' },
  { id: 'ac-4', name: 'Archer\'s Leather Thumb Ring', category: 'Accessories', price: 1000, image: '/images/leather-gorget.png' },
  { id: 'ac-5', name: 'Latex Prosthetic Ears', category: 'Accessories', price: 1200, image: '/images/medieval-paint.png' },

  // Camp & Event Gear
  { id: 'cg-1', name: 'Pavilion Merchant Medieval Tent', category: 'Camp & Event Gear', price: 65000, image: '/images/medieval-tent.png', isFeatured: true },
  { id: 'cg-2', name: 'Steel Double Helmet Display Stand', category: 'Camp & Event Gear', price: 4000, image: '/images/gladitor-helmet.png' },
];

export const CATEGORIES: ProductCategory[] = [
  'Medieval Clothing',
  'Chainmail',
  'Plate Armor',
  'Weapons',
  'Armor Sets',
  'LARP & Fantasy',
  'Accessories',
  'Camp & Event Gear',
  'Featured Collections'
];
