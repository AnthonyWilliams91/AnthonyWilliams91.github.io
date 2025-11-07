export interface Watch {
  id: string;
  name: string;
  collection: string;
  price: number;
  description: string;
  longDescription: string;
  images: {
    main: string;
    gallery: string[];
  };
  specifications: {
    movement: string;
    caseMaterial: string;
    caseDiameter: string;
    caseThickness: string;
    waterResistance: string;
    crystal: string;
    strap: string;
    warranty: string;
  };
  features: string[];
  inStock: boolean;
  preOrder: boolean;
  shippingDate?: string;
}

export interface CartItem {
  watch: Watch;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (watch: Watch) => void;
  removeFromCart: (watchId: string) => void;
  updateQuantity: (watchId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export interface NewsletterFormData {
  email: string;
  name?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
