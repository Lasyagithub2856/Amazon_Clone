import {
  userRegisterReducer,
  userSigninReducer,
  userDetailsReducer,
  userUpdateProfileReducer,
} from './UserReducer';
import {
  USER_REGISTER_REQUEST,
  USER_REGISTER_SUCCESS,
  USER_REGISTER_FAIL,
  USER_SIGNIN_REQUEST,
  USER_SIGNIN_SUCCESS,
  USER_SIGNIN_FAIL,
  USER_SIGNOUT,
  USER_DETAILS_REQUEST,
  USER_DETAILS_SUCCESS,
  USER_DETAILS_FAIL,
  USER_UPDATE_PROFILE_REQUEST,
  USER_UPDATE_PROFILE_SUCCESS,
  USER_UPDATE_PROFILE_FAIL,
  USER_UPDATE_PROFILE_RESET,
} from '../constants/UserConstant';

describe('userRegisterReducer', () => {
  it('returns default state for unknown action', () => {
    expect(userRegisterReducer(undefined, { type: 'UNKNOWN' })).toEqual({});
  });

  it('sets loading on request', () => {
    expect(
      userRegisterReducer({}, { type: USER_REGISTER_REQUEST })
    ).toEqual({ loading: true });
  });

  it('sets userInfo on success', () => {
    const user = { name: 'John', email: 'john@test.com' };
    expect(
      userRegisterReducer({}, { type: USER_REGISTER_SUCCESS, payload: user })
    ).toEqual({ loading: false, userInfo: user });
  });

  it('sets error on fail', () => {
    expect(
      userRegisterReducer({}, {
        type: USER_REGISTER_FAIL,
        payload: 'Email exists',
      })
    ).toEqual({ loading: false, error: 'Email exists' });
  });
});

describe('userSigninReducer', () => {
  it('returns default state for unknown action', () => {
    expect(userSigninReducer(undefined, { type: 'UNKNOWN' })).toEqual({});
  });

  it('sets loading on request', () => {
    expect(
      userSigninReducer({}, { type: USER_SIGNIN_REQUEST })
    ).toEqual({ loading: true });
  });

  it('sets userInfo on success', () => {
    const user = { name: 'John', token: 'abc123' };
    expect(
      userSigninReducer({}, { type: USER_SIGNIN_SUCCESS, payload: user })
    ).toEqual({ loading: false, userInfo: user });
  });

  it('sets error on fail', () => {
    expect(
      userSigninReducer({}, {
        type: USER_SIGNIN_FAIL,
        payload: 'Invalid credentials',
      })
    ).toEqual({ loading: false, error: 'Invalid credentials' });
  });

  it('clears state on signout', () => {
    const loggedIn = { loading: false, userInfo: { name: 'John' } };
    expect(userSigninReducer(loggedIn, { type: USER_SIGNOUT })).toEqual({});
  });
});

describe('userDetailsReducer', () => {
  it('returns default state for unknown action', () => {
    expect(userDetailsReducer(undefined, { type: 'UNKNOWN' })).toEqual({
      loading: true,
    });
  });

  it('sets loading on request', () => {
    expect(
      userDetailsReducer({}, { type: USER_DETAILS_REQUEST })
    ).toEqual({ loading: true });
  });

  it('sets user on success', () => {
    const user = { _id: '1', name: 'John' };
    expect(
      userDetailsReducer({}, { type: USER_DETAILS_SUCCESS, payload: user })
    ).toEqual({ loading: false, user });
  });

  it('sets error on fail', () => {
    expect(
      userDetailsReducer({}, {
        type: USER_DETAILS_FAIL,
        payload: 'User not found',
      })
    ).toEqual({ loading: false, error: 'User not found' });
  });
});

describe('userUpdateProfileReducer', () => {
  it('returns default state for unknown action', () => {
    expect(
      userUpdateProfileReducer(undefined, { type: 'UNKNOWN' })
    ).toEqual({});
  });

  it('sets loading on request', () => {
    expect(
      userUpdateProfileReducer({}, { type: USER_UPDATE_PROFILE_REQUEST })
    ).toEqual({ loading: true });
  });

  it('sets success on update success', () => {
    expect(
      userUpdateProfileReducer({}, { type: USER_UPDATE_PROFILE_SUCCESS })
    ).toEqual({ loading: false, success: true });
  });

  it('sets error on fail', () => {
    expect(
      userUpdateProfileReducer({}, {
        type: USER_UPDATE_PROFILE_FAIL,
        payload: 'Update failed',
      })
    ).toEqual({ loading: false, error: 'Update failed' });
  });

  it('resets state', () => {
    const current = { loading: false, success: true };
    expect(
      userUpdateProfileReducer(current, { type: USER_UPDATE_PROFILE_RESET })
    ).toEqual({});
  });
});
