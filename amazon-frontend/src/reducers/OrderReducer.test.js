import {
  orderCreateReducer,
  orderDetailsReducer,
  orderPayReducer,
  orderMineListReducer,
} from './OrderReducer';
import {
  ORDER_CREATE_REQUEST,
  ORDER_CREATE_SUCCESS,
  ORDER_CREATE_FAIL,
  ORDER_CREATE_RESET,
  ORDER_DETAILS_REQUEST,
  ORDER_DETAILS_SUCCESS,
  ORDER_DETAILS_FAIL,
  ORDER_PAY_REQUEST,
  ORDER_PAY_SUCCESS,
  ORDER_PAY_FAIL,
  ORDER_PAY_RESET,
  ORDER_MINE_REQUEST,
  ORDER_MINE_SUCCESS,
  ORDER_MINE_FAIL,
} from '../constants/OrderConstant';

describe('orderCreateReducer', () => {
  it('returns default state for unknown action', () => {
    expect(orderCreateReducer(undefined, { type: 'UNKNOWN' })).toEqual({});
  });

  it('sets loading on request', () => {
    expect(orderCreateReducer({}, { type: ORDER_CREATE_REQUEST })).toEqual({
      loading: true,
    });
  });

  it('sets order on success', () => {
    const order = { _id: 'o1', totalPrice: 100 };
    const state = orderCreateReducer(
      {},
      { type: ORDER_CREATE_SUCCESS, payload: order }
    );
    expect(state).toEqual({ loading: true, success: true, order });
  });

  it('sets error on fail', () => {
    expect(
      orderCreateReducer(
        {},
        { type: ORDER_CREATE_FAIL, payload: 'Server error' }
      )
    ).toEqual({ loading: false, error: 'Server error' });
  });

  it('resets state', () => {
    const current = { loading: false, success: true, order: {} };
    expect(orderCreateReducer(current, { type: ORDER_CREATE_RESET })).toEqual(
      {}
    );
  });
});

describe('orderDetailsReducer', () => {
  it('returns default state for unknown action', () => {
    expect(orderDetailsReducer(undefined, { type: 'UNKNOWN' })).toEqual({
      loading: true,
    });
  });

  it('sets loading on request', () => {
    expect(orderDetailsReducer({}, { type: ORDER_DETAILS_REQUEST })).toEqual({
      loading: true,
    });
  });

  it('sets order on success', () => {
    const order = { _id: 'o1', items: [] };
    expect(
      orderDetailsReducer(
        {},
        { type: ORDER_DETAILS_SUCCESS, payload: order }
      )
    ).toEqual({ loading: false, order });
  });

  it('sets error on fail', () => {
    expect(
      orderDetailsReducer(
        {},
        { type: ORDER_DETAILS_FAIL, payload: 'Not found' }
      )
    ).toEqual({ loading: false, error: 'Not found' });
  });
});

describe('orderPayReducer', () => {
  it('returns default state for unknown action', () => {
    expect(orderPayReducer(undefined, { type: 'UNKNOWN' })).toEqual({});
  });

  it('sets loading on request', () => {
    expect(orderPayReducer({}, { type: ORDER_PAY_REQUEST })).toEqual({
      loading: true,
    });
  });

  it('sets success on pay success', () => {
    expect(orderPayReducer({}, { type: ORDER_PAY_SUCCESS })).toEqual({
      loading: false,
      success: true,
    });
  });

  it('sets error on fail', () => {
    expect(
      orderPayReducer(
        {},
        { type: ORDER_PAY_FAIL, payload: 'Payment failed' }
      )
    ).toEqual({ loading: false, error: 'Payment failed' });
  });

  it('resets state', () => {
    expect(
      orderPayReducer({ loading: false, success: true }, { type: ORDER_PAY_RESET })
    ).toEqual({});
  });
});

describe('orderMineListReducer', () => {
  it('returns default state for unknown action', () => {
    expect(orderMineListReducer(undefined, { type: 'UNKNOWN' })).toEqual({
      orders: [],
    });
  });

  it('sets loading on request', () => {
    expect(
      orderMineListReducer({ orders: [] }, { type: ORDER_MINE_REQUEST })
    ).toEqual({ loading: true });
  });

  it('sets orders on success', () => {
    const orders = [{ _id: 'o1' }, { _id: 'o2' }];
    expect(
      orderMineListReducer(
        { orders: [] },
        { type: ORDER_MINE_SUCCESS, payload: orders }
      )
    ).toEqual({ loading: false, orders });
  });

  it('sets error on fail', () => {
    expect(
      orderMineListReducer(
        { orders: [] },
        { type: ORDER_MINE_FAIL, payload: 'Fetch error' }
      )
    ).toEqual({ loading: false, error: 'Fetch error' });
  });
});
