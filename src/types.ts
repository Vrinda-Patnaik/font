export type SceneId = 
  | 'hero'
  | 'fonthill'
  | 'fruit-belt'
  | 'coffee-plant'
  | 'farmers'
  | 'roasters'
  | 'baristas'
  | 'your-cup'
  | 'menu'
  | 'seasonal'
  | 'visit';

export interface SceneConfig {
  id: SceneId;
  label: string;
  shortName: string;
  bgColor: string; // Tailwind or hex color string for smooth environment transitions
  textColor: string;
  accentColor: string;
}

export type MenuCategory = 'food' | 'coffee' | 'non-coffee' | 'seasonal';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price?: string; // Display string or "Ask in café"
  basePriceNum?: number;
  dietary?: string; // e.g., "Vegetarian"
  popular?: boolean;
  image?: string;
  tempOptions?: ('Hot' | 'Iced')[];
  allowsMilkOptions?: boolean;
  allowsAddons?: boolean;
}

export interface OrderCustomization {
  item: MenuItem;
  quantity: number;
  temperature?: 'Hot' | 'Iced';
  milk?: 'Whole Milk' | 'Oat Milk' | 'Almond Milk' | 'Coconut Milk' | 'No Milk';
  sweetness?: 'Standard' | 'Half Sweet' | 'Extra Sweet' | 'Unsweetened';
  addons?: string[];
  specialInstructions?: string;
}

export interface CartItem extends OrderCustomization {
  cartId: string;
  unitPrice: number;
}

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export interface SeasonalTheme {
  id: Season;
  name: string;
  subtitle: string;
  accentClass: string;
  bgGradient: string;
  colorHex: string;
  description: string;
  featuredDrinks: MenuItem[];
}
