import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';

export const generateToken = (userId, role) => {
  return jwt.sign({ _id: userId, role }, config.jwtSecret, { expiresIn: '7d' });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch (error) {
    throw new Error('Invalid token');
  }
};
