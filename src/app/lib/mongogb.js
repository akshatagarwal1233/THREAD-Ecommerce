
import mongoose from "mongoose";

const MONGODB_URI = process.env["MONGODB_URI"];

console.log("URI loaded:", !!process.env.MONGODB_URI);

if (!MONGODB_URI) {
  throw new Error("Please add MONGODB_URI to .env.local");
}

const cached = globalThis;

if (!cached.mongoose) {
  cached.mongoose = {
    conn: null,
    promise: null,
  };
}

async function connectDB() {
  if (cached.mongoose.conn) {
    return cached.mongoose.conn;
  }

  if (!cached.mongoose.promise) {
    cached.mongoose.promise = mongoose.connect(MONGODB_URI, {
      dbName: "Thread",
    });
  }

  cached.mongoose.conn = await cached.mongoose.promise;

  return cached.mongoose.conn;
}

export default connectDB;
