export type CategorySlug =
  | 'face-base-makeup'
  | 'eye-makeup'
  | 'lip-products'
  | 'skincare'
  | 'haircare-styling'
  | 'fragrances-body-care'
  | 'nails-beauty-tools';

export interface ProductMedia {
  image: string;
  objectPosition: string;
  scale?: number;
  transformOrigin?: string;
  illustration?: 'eyelash-curler';
}

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  media: ProductMedia;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryName: string;
  /** Exact whole PKR price (converted to integer paisa for all arithmetic). */
  pricePKR: number;
  description: string;
  inStock: boolean;
  featured: boolean;
  media: ProductMedia;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface ResolvedCartItem {
  product: Product;
  quantity: number;
  unitPricePaisa: number;
  lineTotalPaisa: number;
}

export interface OrderPricing {
  itemCount: number;
  subtotalPaisa: number;
  taxPaisa: number;
  deliveryPaisa: number;
  finalTotalPaisa: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  email: string;
  postalCode: string;
}

export interface OrderConfirmationRecord {
  orderNumber: string;
  placedAt: string;
  customer: CustomerDetails;
  items: ResolvedCartItem[];
  pricing: OrderPricing;
}

export interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PolicyPageContent {
  title: string;
  subtitle: string;
  editableNotice: string;
  sections: PolicySection[];
}
