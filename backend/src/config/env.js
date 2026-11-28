import dotenv from 'dotenv';

dotenv.config();

const rawOrigins = process.env.CORS_ORIGIN || 'http://localhost:5173';

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/apexmotors',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  corsOrigins: rawOrigins.split(',').map((origin) => origin.trim()).filter(Boolean),
};

if (!env.jwtSecret && env.nodeEnv !== 'test') {
  console.warn('⚠️  WARNING: JWT_SECRET is not set in environment variables.');
}
