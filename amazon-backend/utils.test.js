import { jest } from '@jest/globals';
import jwt from 'jsonwebtoken';
import { generateToken, isAuth, isAdmin } from './utils.js';

describe('generateToken', () => {
  it('returns a valid JWT containing user data', () => {
    const user = { _id: '123', name: 'John', email: 'john@test.com', isAdmin: false };
    const token = generateToken(user);
    const decoded = jwt.verify(token, 'somethingsecret');
    expect(decoded._id).toBe('123');
    expect(decoded.name).toBe('John');
    expect(decoded.email).toBe('john@test.com');
    expect(decoded.isAdmin).toBe(false);
  });

  it('generates token for admin user', () => {
    const user = { _id: '456', name: 'Admin', email: 'admin@test.com', isAdmin: true };
    const token = generateToken(user);
    const decoded = jwt.verify(token, 'somethingsecret');
    expect(decoded.isAdmin).toBe(true);
  });

  it('token has expiration', () => {
    const user = { _id: '1', name: 'Test', email: 't@t.com', isAdmin: false };
    const token = generateToken(user);
    const decoded = jwt.verify(token, 'somethingsecret');
    expect(decoded.exp).toBeDefined();
  });
});

describe('isAuth middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = { headers: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn(),
    };
    next = jest.fn();
  });

  it('sends 401 when no authorization header', () => {
    isAuth(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.send).toHaveBeenCalledWith({ message: 'No token' });
    expect(next).not.toHaveBeenCalled();
  });

  it('sends 401 for invalid token', () => {
    req.headers.authorization = 'Bearer invalidtoken';
    isAuth(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.send).toHaveBeenCalledWith({ message: 'Invalid token' });
  });

  it('calls next and sets req.user for valid token', () => {
    const user = { _id: '1', name: 'John', email: 'j@t.com', isAdmin: false };
    const token = generateToken(user);
    req.headers.authorization = `Bearer ${token}`;
    isAuth(req, res, next);
    expect(next).toHaveBeenCalled();
    expect(req.user._id).toBe('1');
    expect(req.user.name).toBe('John');
  });
});

describe('isAdmin middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = { user: null };
    res = {
      status: jest.fn().mockReturnThis(),
      send: jest.fn(),
    };
    next = jest.fn();
  });

  it('calls next when user is admin', () => {
    req.user = { isAdmin: true };
    isAdmin(req, res, next);
    expect(next).toHaveBeenCalled();
  });

  it('sends 401 when user is not admin', () => {
    req.user = { isAdmin: false };
    isAdmin(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.send).toHaveBeenCalledWith({ message: 'Invalid admin token' });
  });

  it('sends 401 when no user on request', () => {
    req.user = null;
    isAdmin(req, res, next);
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.send).toHaveBeenCalledWith({ message: 'Invalid admin token' });
  });
});
