import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongoMemoryServer = null;

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (mongoUri) {
      try {
        await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
        console.log(`[MongoDB] Connected to external database: ${mongoose.connection.host}`);
        return;
      } catch (err) {
        console.warn(`[MongoDB] Could not connect to MONGODB_URI (${err.message}). Falling back to MongoMemoryServer...`);
      }
    }

    // Fallback to MongoMemoryServer if no URI or external connection failed
    mongoMemoryServer = await MongoMemoryServer.create();
    const uri = mongoMemoryServer.getUri();
    await mongoose.connect(uri);
    console.log(`[MongoDB] Connected to embedded in-memory database at ${uri}`);
  } catch (error) {
    console.error(`[MongoDB] Error connecting to database:`, error);
    process.exit(1);
  }
};
