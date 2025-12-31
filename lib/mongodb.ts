// lib/mongodb.ts — FINAL

import { MongoClient } from "mongodb";

const IDENTITY_URI = process.env.MONGO_URI;             // identity DB
const CONTENT_URI = process.env.MONGO_CONTENT_URI;      // content DB

if (!IDENTITY_URI) throw new Error("Missing MONGO_URI");
if (!CONTENT_URI) throw new Error("Missing MONGO_CONTENT_URI");

let cached = (global as any)._mongoCache;

if (!cached) {
  cached = (global as any)._mongoCache = {
    identityClient: null,
    contentClient: null
  };
}

export async function getDatabases() {
  if (!cached.identityClient) {
    cached.identityClient = new MongoClient(IDENTITY_URI);
    await cached.identityClient.connect();
    console.log("Connected → Identity DB");
  }

  if (!cached.contentClient) {
    cached.contentClient = new MongoClient(CONTENT_URI);
    await cached.contentClient.connect();
    console.log("Connected → Content DB");
  }

  const dbIdentity = cached.identityClient.db("rareearthminerals_identity");
  const dbContent = cached.contentClient.db("rareearthminerals");

  return { dbIdentity, dbContent };
}

