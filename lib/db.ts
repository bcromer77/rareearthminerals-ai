// lib/db.ts

import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error("❌ Missing MONGO_URI in environment variables");
}

// ⚠️ IMPORTANT: We must cache mongoose across hot reloads
declare global {
  var _mongoose: any;
}

export async function connectDB() {
  if (global._mongoose) {
    return global._mongoose;
  }

  // CONNECT TO THE CORRECT DATABASE
  const conn = await mongoose.connect(MONGO_URI, {
    dbName: "rareearthminerals_identity",   // 🚨 THIS FIXES EVERYTHING
    bufferCommands: false,
  });

  global._mongoose = conn;
  return conn;
}

