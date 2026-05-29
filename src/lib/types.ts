// ===== Product Types =====
export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  material: string;
  price: number;
  currency: string;
  image: string;
  imageAlt: string;
  category: string;
  isLimitedEdition?: boolean;
  isNew?: boolean;
  dimensions?: string;
  description?: string;
  features?: string[];
  colors?: ProductColor[];
  sizes?: ProductSize[];
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSize {
  label: string;
  dimensions: string;
  price: number;
}

// ===== Collection Types =====
export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
  productCount?: number;
}

// ===== Testimonial Types =====
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
  company: string;
}

// ===== Journal Types =====
export interface JournalEntry {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  imageAlt: string;
  readTime: string;
}

// ===== Cart Types =====
export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedColor?: ProductColor;
  selectedSize?: ProductSize;
}

// ===== Navigation Types =====
export interface NavLink {
  label: string;
  href: string;
}

// ===== Footer Types =====
export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

// ===== Order Types =====
export interface OrderStatus {
  id: string;
  status: "confirmed" | "processing" | "shipped" | "delivered";
  date: string;
  description: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  date: string;
  total: number;
  currency: string;
  items: CartItem[];
  statuses: OrderStatus[];
  currentStatus: string;
}
