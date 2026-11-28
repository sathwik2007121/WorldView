import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/worldview';
  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
    isConnected = true;
    console.log(`[WorldView DB] MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    isConnected = false;
    console.log(`[WorldView DB] MongoDB offline (${err.message}). Using high-performance In-Memory Cache.`);
  }
};

export const getIsConnected = () => isConnected;
