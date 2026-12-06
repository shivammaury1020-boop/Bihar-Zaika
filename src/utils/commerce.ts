import {
  BRAND_INFO,
  CategorySlug,
  Product,
} from '../data/products';

export interface CartItem {
  cartItemId: string; // `${productId}::${packSizeId}`
  productId: string;
  productName: string;
  categoryName: string;
  image: string;
  packSizeId: string;
  packSizeLabel: string;
  unitDemoPrice: number;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  demoDeliveryCharge: number;
  finalTotal: number;
}

export interface CustomerCheckoutInfo {
  fullName: string;
  mobileNumber: string;
  email: string;
  deliveryAddress: string;
  city: string;
  state: string;
  pinCode: string;
  paymentMethod: 'cod' | 'upi_demo';
  orderNotes?: string;
}

export interface WholesaleEnquiryInfo {
  businessName: string;
  contactPerson: string;
  mobileNumber: string;
  email: string;
  productInterest: string;
  estimatedQuantity: string;
  message: string;
}

export interface ContactFormInfo {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

export const DEMO_DELIVERY_CHARGE = 60;
export const DEMO_FREE_DELIVERY_THRESHOLD = 999;

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function filterAndSearchProducts(
  products: Product[],
  category: CategorySlug,
  searchQuery: string,
  sortBy: 'featured' | 'price-asc' | 'price-desc' = 'featured'
): Product[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesCategory =
      category === 'all' ||
      product.categorySlug === category ||
      (category === 'festival' && product.isFestivalSpecial);

    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      product.name,
      product.categoryName,
      product.shortDescription,
      product.fullDescription,
      product.highlightTag,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  if (sortBy === 'price-asc') {
    return [...filtered].sort(
      (a, b) => a.packSizes[0].demoPrice - b.packSizes[0].demoPrice
    );
  }

  if (sortBy === 'price-desc') {
    return [...filtered].sort(
      (a, b) => b.packSizes[0].demoPrice - a.packSizes[0].demoPrice
    );
  }

  return filtered;
}

export function addItemToCart(
  cart: CartItem[],
  product: Product,
  packSizeId: string,
  quantityToAdd: number
): CartItem[] {
  if (quantityToAdd <= 0) {
    return cart;
  }

  const selectedPack =
    product.packSizes.find((p) => p.id === packSizeId) || product.packSizes[0];
  const cartItemId = `${product.id}::${selectedPack.id}`;

  const existingIndex = cart.findIndex((item) => item.cartItemId === cartItemId);
  if (existingIndex > -1) {
    return cart.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + quantityToAdd }
        : item
    );
  }

  const newItem: CartItem = {
    cartItemId,
    productId: product.id,
    productName: product.name,
    categoryName: product.categoryName,
    image: product.image,
    packSizeId: selectedPack.id,
    packSizeLabel: selectedPack.label,
    unitDemoPrice: selectedPack.demoPrice,
    quantity: quantityToAdd,
  };

  return [...cart, newItem];
}

export function updateCartItemQuantity(
  cart: CartItem[],
  cartItemId: string,
  nextQuantity: number
): CartItem[] {
  if (nextQuantity <= 0) {
    return cart.filter((item) => item.cartItemId !== cartItemId);
  }

  return cart.map((item) =>
    item.cartItemId === cartItemId ? { ...item, quantity: nextQuantity } : item
  );
}

export function removeCartItem(cart: CartItem[], cartItemId: string): CartItem[] {
  return cart.filter((item) => item.cartItemId !== cartItemId);
}

export function calculateCartTotals(cart: CartItem[]): CartTotals {
  const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce(
    (acc, item) => acc + item.unitDemoPrice * item.quantity,
    0
  );

  if (subtotal === 0) {
    return {
      itemCount: 0,
      subtotal: 0,
      demoDeliveryCharge: 0,
      finalTotal: 0,
    };
  }

  const demoDeliveryCharge =
    subtotal >= DEMO_FREE_DELIVERY_THRESHOLD ? 0 : DEMO_DELIVERY_CHARGE;

  return {
    itemCount,
    subtotal,
    demoDeliveryCharge,
    finalTotal: subtotal + demoDeliveryCharge,
  };
}

export function validateCheckoutForm(
  info: CustomerCheckoutInfo
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!info.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }
  const cleanPhone = info.mobileNumber.replace(/[\s-]/g, '');
  if (!cleanPhone || !/^\+?[0-9]{10,13}$/.test(cleanPhone)) {
    errors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
  }
  if (!info.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!info.deliveryAddress.trim()) {
    errors.deliveryAddress = 'Please enter your delivery address.';
  }
  if (!info.city.trim()) {
    errors.city = 'Please enter your city.';
  }
  if (!info.state.trim()) {
    errors.state = 'Please enter your state.';
  }
  if (!info.pinCode.trim() || !/^[0-9]{6}$/.test(info.pinCode.trim())) {
    errors.pinCode = 'Please enter a valid 6-digit PIN code.';
  }

  return errors;
}

export function buildWhatsAppOrderMessage(
  cart: CartItem[],
  totals: CartTotals,
  customer: CustomerCheckoutInfo
): string {
  const paymentLabel =
    customer.paymentMethod === 'cod'
      ? 'Cash on Delivery (Subject to Business Confirmation)'
      : 'UPI Payment Enquiry (Demo Interface - To be shared on WhatsApp)';

  const itemLines = cart
    .map(
      (item, index) =>
        `${index + 1}. ${item.productName} (${item.packSizeLabel}) x ${
          item.quantity
        } = ${formatINR(item.unitDemoPrice * item.quantity)} [Demo Price]`
    )
    .join('\n');

  const lines = [
    `*NAMASTE BIHAR ZAIKA - NEW ORDER ENQUIRY*`,
    `----------------------------------------`,
    `*Order Items:*`,
    itemLines,
    ``,
    `*Order Summary (Sample/Demo Pricing):*`,
    `Subtotal: ${formatINR(totals.subtotal)}`,
    `Delivery Charges (Demo): ${
      totals.demoDeliveryCharge === 0
        ? 'FREE (Demo)'
        : formatINR(totals.demoDeliveryCharge)
    }`,
    `*Estimated Total: ${formatINR(totals.finalTotal)} (Demo Price)*`,
    `*Preferred Payment Option:* ${paymentLabel}`,
    `----------------------------------------`,
    `*Customer Details:*`,
    `Name: ${customer.fullName.trim()}`,
    `Mobile: ${customer.mobileNumber.trim()}`,
    `Email: ${customer.email.trim()}`,
    `Address: ${customer.deliveryAddress.trim()}, ${customer.city.trim()}, ${customer.state.trim()} - ${customer.pinCode.trim()}`,
  ];

  if (customer.orderNotes && customer.orderNotes.trim()) {
    lines.push(`Notes: ${customer.orderNotes.trim()}`);
  }

  lines.push(
    `----------------------------------------`,
    `Please confirm actual product availability, final pricing, and delivery details.`
  );

  return lines.join('\n');
}

export function buildDirectProductWhatsAppMessage(
  product: Product,
  packSizeLabel: string,
  demoPrice: number,
  quantity: number
): string {
  return [
    `Namaste *${BRAND_INFO.name}*!`,
    `I would like to enquire about ordering:`,
    ``,
    `• *Product:* ${product.name}`,
    `• *Pack Size:* ${packSizeLabel}`,
    `• *Quantity:* ${quantity}`,
    `• *Listed Demo Price:* ${formatINR(demoPrice * quantity)} (${formatINR(
      demoPrice
    )} each - Sample Price)`,
    ``,
    `Please share the confirmed price, availability, and delivery details.`,
  ].join('\n');
}

export function buildWholesaleWhatsAppMessage(info: WholesaleEnquiryInfo): string {
  return [
    `*BIHAR ZAIKA - WHOLESALE & BULK ORDER ENQUIRY*`,
    `----------------------------------------`,
    `*Business Name:* ${info.businessName.trim()}`,
    `*Contact Person:* ${info.contactPerson.trim()}`,
    `*Mobile Number:* ${info.mobileNumber.trim()}`,
    `*Email:* ${info.email.trim()}`,
    `*Product Interest:* ${info.productInterest.trim()}`,
    `*Estimated Quantity:* ${info.estimatedQuantity.trim()}`,
    `*Message:* ${info.message.trim() || 'Please share wholesale catalogue & pricing.'}`,
    `----------------------------------------`,
  ].join('\n');
}

export function buildContactWhatsAppMessage(info: ContactFormInfo): string {
  return [
    `*BIHAR ZAIKA - CUSTOMER ENQUIRY*`,
    `----------------------------------------`,
    `*Name:* ${info.name.trim()}`,
    `*Phone:* ${info.phone.trim()}`,
    `*Email:* ${info.email.trim()}`,
    `*Subject:* ${info.subject.trim()}`,
    `*Message:* ${info.message.trim()}`,
  ].join('\n');
}

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
