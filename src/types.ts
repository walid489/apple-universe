export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  img: string;
  category: 'mac' | 'iphone' | 'ipad' | 'watch';
  specs: ProductSpec[];
  colors: ProductColor[];
  highlights: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: ProductColor;
}
