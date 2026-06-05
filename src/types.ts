export interface Product {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  price: number;
  image: string;
  category: 'llaveros' | 'flores' | 'bikinis' | 'amigurumis';
  features: string[];
  rating: number;
  sizeOptions?: string[];
  colorOptions?: { name: string; hex: string }[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatarColor: string;
  isVerified: boolean;
}

export interface CustomOrder {
  category: string;
  size: 'small' | 'medium' | 'large';
  basePalette: string;
  secondaryPalette: string;
  customNote: string;
  contactWhatsApp: string;
}
