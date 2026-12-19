import dns from 'node:dns';
import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn(
      '[DB] MONGODB_URI is not set. API will run in limited mode until MongoDB Atlas is configured.'
    );
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      autoIndex: process.env.NODE_ENV !== 'production',
      serverSelectionTimeoutMS: 8000,
    });
    isConnected = true;
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.name}`);
    return true;
  } catch (err) {
    // Some local ISP/Windows resolvers block SRV lookups for mongodb+srv://
    if (err.code === 'ECONNREFUSED' && err.syscall === 'querySrv') {
      try {
        dns.setServers(['1.1.1.1', '8.8.8.8']);
        await mongoose.connect(uri, {
          autoIndex: process.env.NODE_ENV !== 'production',
          serverSelectionTimeoutMS: 8000,
        });
        isConnected = true;
        console.log(`[DB] Connected to MongoDB (fallback DNS): ${mongoose.connection.name}`);
        return true;
      } catch (retryErr) {
        isConnected = false;
        console.error('[DB] MongoDB connection failed:', retryErr.message);
        return false;
      }
    }
    isConnected = false;
    console.error('[DB] MongoDB connection failed:', err.message);
    return false;
  }
}

export function getDbStatus() {
  return {
    connected: isConnected && mongoose.connection.readyState === 1,
    readyState: mongoose.connection.readyState,
  };
}
