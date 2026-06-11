import { cartReducer } from './CartReducer';
import {
  CART_ADD_ITEM,
  CART_REMOVE_ITEM,
  CART_EMPTY,
  CART_SAVE_SHIPPING_ADDRESS,
  CART_SAVE_PAYMENT_METHOD,
} from '../constants/CartConstant';

describe('cartReducer', () => {
  const initialState = { cartItems: [] };

  it('returns default state for unknown action', () => {
    expect(cartReducer(undefined, { type: 'UNKNOWN' })).toEqual(initialState);
  });

  it('adds a new item to the cart', () => {
    const item = { product: '1', name: 'Laptop', qty: 1 };
    const state = cartReducer(initialState, {
      type: CART_ADD_ITEM,
      payload: item,
    });
    expect(state.cartItems).toEqual([item]);
  });

  it('updates quantity when adding an existing item', () => {
    const item = { product: '1', name: 'Laptop', qty: 1 };
    const updatedItem = { product: '1', name: 'Laptop', qty: 3 };
    const stateWithItem = { cartItems: [item] };
    const state = cartReducer(stateWithItem, {
      type: CART_ADD_ITEM,
      payload: updatedItem,
    });
    expect(state.cartItems).toEqual([updatedItem]);
    expect(state.cartItems).toHaveLength(1);
  });

  it('adds multiple different items', () => {
    const item1 = { product: '1', name: 'Laptop', qty: 1 };
    const item2 = { product: '2', name: 'Mouse', qty: 2 };
    let state = cartReducer(initialState, {
      type: CART_ADD_ITEM,
      payload: item1,
    });
    state = cartReducer(state, {
      type: CART_ADD_ITEM,
      payload: item2,
    });
    expect(state.cartItems).toEqual([item1, item2]);
  });

  it('removes an item from the cart', () => {
    const item1 = { product: '1', name: 'Laptop', qty: 1 };
    const item2 = { product: '2', name: 'Mouse', qty: 2 };
    const stateWithItems = { cartItems: [item1, item2] };
    const state = cartReducer(stateWithItems, {
      type: CART_REMOVE_ITEM,
      payload: '1',
    });
    expect(state.cartItems).toEqual([item2]);
  });

  it('empties the cart', () => {
    const stateWithItems = {
      cartItems: [
        { product: '1', name: 'Laptop', qty: 1 },
        { product: '2', name: 'Mouse', qty: 2 },
      ],
    };
    const state = cartReducer(stateWithItems, { type: CART_EMPTY });
    expect(state.cartItems).toEqual([]);
  });

  it('saves shipping address', () => {
    const address = {
      fullName: 'John',
      address: '123 Street',
      city: 'NYC',
      postalCode: '10001',
      country: 'US',
    };
    const state = cartReducer(initialState, {
      type: CART_SAVE_SHIPPING_ADDRESS,
      payload: address,
    });
    expect(state.shippingAddress).toEqual(address);
  });

  it('saves payment method', () => {
    const state = cartReducer(initialState, {
      type: CART_SAVE_PAYMENT_METHOD,
      payload: 'PayPal',
    });
    expect(state.paymentMethod).toBe('PayPal');
  });
});
