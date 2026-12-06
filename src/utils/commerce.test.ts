import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/products';
import {
  addItemToCart,
  buildWhatsAppOrderMessage,
   buildWholesaleWhatsAppMessage,
  calculateCartTotals,
  createWhatsAppUrl,
  filterAndSearchProducts,
  removeCartItem,
  updateCartItemQuantity,
  validateCheckoutForm,
} from './commerce';

test('filterAndSearchProducts filters by category and search query', () => {
  const thekuaOnly = filterAndSearchProducts(PRODUCTS, 'thekua', '');
  assert.equal(thekuaOnly.length, 1);
  assert.equal(thekuaOnly[0].id, 'desi-ghee-thekua');

  const searchResult = filterAndSearchProducts(PRODUCTS, 'all', 'sattu');
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, 'sattu-drink');

  const festivalItems = filterAndSearchProducts(PRODUCTS, 'festival', '');
  assert.ok(festivalItems.length >= 3);
});

test('cart operations add, increment, update quantity, remove, and calculate totals', () => {
  const thekua = PRODUCTS[0]; // 250g = 180, 500g = 340
  let cart = addItemToCart([], thekua, '500g', 2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);
  assert.equal(cart[0].unitDemoPrice, 340);

  // Adding same product and pack size increments quantity
  cart = addItemToCart(cart, thekua, '500g', 1);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);

  let totals = calculateCartTotals(cart);
  assert.equal(totals.itemCount, 3);
  assert.equal(totals.subtotal, 1020);
  assert.equal(totals.demoDeliveryCharge, 0); // >= 999 threshold
  assert.equal(totals.finalTotal, 1020);

  // Reduce quantity to 1 (subtotal 340 < 999, delivery 60)
  cart = updateCartItemQuantity(cart, cart[0].cartItemId, 1);
  totals = calculateCartTotals(cart);
  assert.equal(totals.subtotal, 340);
  assert.equal(totals.demoDeliveryCharge, 60);
  assert.equal(totals.finalTotal, 400);

  // Remove item
  cart = removeCartItem(cart, cart[0].cartItemId);
  assert.equal(cart.length, 0);
  assert.equal(calculateCartTotals(cart).finalTotal, 0);
});

test('validateCheckoutForm catches invalid fields and passes valid Indian address details', () => {
  const invalidErrors = validateCheckoutForm({
    fullName: '',
    mobileNumber: '123',
    email: 'invalid-email',
    deliveryAddress: '',
    city: '',
    state: '',
    pinCode: '12',
    paymentMethod: 'cod',
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.mobileNumber);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.pinCode);

  const validErrors = validateCheckoutForm({
    fullName: 'Aarav Sinha',
    mobileNumber: '9876543210',
    email: 'aarav@example.com',
    deliveryAddress: '42 Boring Road',
    city: 'Patna',
    state: 'Bihar',
    pinCode: '800001',
    paymentMethod: 'cod',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('buildWhatsAppOrderMessage and buildWholesaleWhatsAppMessage format target number +91 7410849230', () => {
  const thekua = PRODUCTS[0];
  const cart = addItemToCart([], thekua, '500g', 2);
  const totals = calculateCartTotals(cart);
  const msg = buildWhatsAppOrderMessage(cart, totals, {
    fullName: 'Aarav Sinha',
    mobileNumber: '9876543210',
    email: 'aarav@example.com',
    deliveryAddress: '42 Boring Road',
    city: 'Patna',
    state: 'Bihar',
    pinCode: '800001',
    paymentMethod: 'cod',
  });

  assert.ok(msg.includes('Desi Ghee Thekua'));
  assert.ok(msg.includes('Demo Price'));
  assert.ok(msg.includes('Aarav Sinha'));

  const waUrl = createWhatsAppUrl(msg);
  assert.ok(waUrl.startsWith('https://wa.me/917410849230?text='));

  const b2bMsg = buildWholesaleWhatsAppMessage({
    businessName: 'Patna Heritage Sweets',
    contactPerson: 'Rajesh Kumar',
    mobileNumber: '9876543210',
    email: 'rajesh@example.com',
    productInterest: 'Desi Ghee Thekua',
    estimatedQuantity: '100 Packs',
    message: 'Need festive hampers for Diwali',
  });
  assert.ok(b2bMsg.includes('Patna Heritage Sweets'));
  assert.ok(b2bMsg.includes('100 Packs'));
});
