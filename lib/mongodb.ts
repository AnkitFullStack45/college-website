import mongoose from "mongoose";

const store = globalThis as unknown as {
  mongoosePromise?: Promise<typeof mongoose>;
};

export default async function connectDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing in .env.local");

  store.mongoosePromise ??= mongoose.connect(uri);

  try {
    return await store.mongoosePromise;
  } catch (error) {
    store.mongoosePromise = undefined;
    throw error;
  }
}