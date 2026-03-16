import dotenv from 'dotenv';

dotenv.config();

const corsOriginRaw = process.env.CORS_ORIGIN || 'http://localhost:5173';
const corsOrigins = corsOriginRaw
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/bookitnow',
  jwtSecret: process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_this_in_production_12345',
  corsOrigins,
};

export default config;
