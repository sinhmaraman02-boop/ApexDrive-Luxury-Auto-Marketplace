import mongoose from 'mongoose';
import { env } from './env.js';

let memoryServer = null;

export async function connectDatabase(uri = env.mongoUri) {
  mongoose.set('strictQuery', true);

  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    console.log(`✅ MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (err) {
    if (env.nodeEnv !== 'development') {
      throw err;
    }

    console.warn(`⚠️  Could not connect to MongoDB at ${uri} (${err.message}).`);
    console.warn('⚠️  Starting local in-memory MongoDB for development testing...');
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create({
      instance: { dbName: 'apexmotors' },
    });
    const memUri = memoryServer.getUri();
    const conn = await mongoose.connect(memUri);
    console.log(`✅ In-memory MongoDB ready: ${memUri}`);
    return conn;
  }
}
