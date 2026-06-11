import { prodcutListReducer, prodcutDetailsReducer } from './ProductReducer';
import {
  PRODUCT_LIST_REQUEST,
  PRODUCT_LIST_SUCCESS,
  PRODUCT_LIST_FAIL,
  PRODUCT_DETAILS_REQUEST,
  PRODUCT_DETAILS_SUCCESS,
  PRODUCT_DETAILS_FAIL,
} from '../constants/ProductConstants';

describe('prodcutListReducer', () => {
  const initialState = { loading: true, products: [] };

  it('returns default state for unknown action', () => {
    expect(prodcutListReducer(undefined, { type: 'UNKNOWN' })).toEqual(
      initialState
    );
  });

  it('sets loading on PRODUCT_LIST_REQUEST', () => {
    const state = prodcutListReducer(initialState, {
      type: PRODUCT_LIST_REQUEST,
    });
    expect(state).toEqual({ loading: true });
  });

  it('sets products on PRODUCT_LIST_SUCCESS', () => {
    const products = [{ _id: '1', name: 'Laptop' }];
    const state = prodcutListReducer(initialState, {
      type: PRODUCT_LIST_SUCCESS,
      payload: products,
    });
    expect(state).toEqual({ loading: false, products });
  });

  it('sets error on PRODUCT_LIST_FAIL', () => {
    const state = prodcutListReducer(initialState, {
      type: PRODUCT_LIST_FAIL,
      payload: 'Network error',
    });
    expect(state).toEqual({ loading: false, error: 'Network error' });
  });
});

describe('prodcutDetailsReducer', () => {
  const initialState = { loading: true, product: {} };

  it('returns default state for unknown action', () => {
    expect(prodcutDetailsReducer(undefined, { type: 'UNKNOWN' })).toEqual(
      initialState
    );
  });

  it('sets loading on PRODUCT_DETAILS_REQUEST', () => {
    const state = prodcutDetailsReducer(initialState, {
      type: PRODUCT_DETAILS_REQUEST,
    });
    expect(state).toEqual({ loading: true });
  });

  it('sets product on PRODUCT_DETAILS_SUCCESS', () => {
    const product = { _id: '1', name: 'Laptop', price: 600 };
    const state = prodcutDetailsReducer(initialState, {
      type: PRODUCT_DETAILS_SUCCESS,
      payload: product,
    });
    expect(state).toEqual({ loading: false, product });
  });

  it('sets error on PRODUCT_DETAILS_FAIL', () => {
    const state = prodcutDetailsReducer(initialState, {
      type: PRODUCT_DETAILS_FAIL,
      payload: 'Not found',
    });
    expect(state).toEqual({ loading: false, error: 'Not found' });
  });
});
