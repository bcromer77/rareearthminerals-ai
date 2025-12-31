// lib/apiAuth.ts — final version
import { getDatabases } from "@/lib/mongodb";
import { headers } from "next/headers";

export async function validateApiKey() {
  const h = await headers(); // MUST be awaited

  const key = h.get("x-api-key");
  if (!key) return { isValid: false };

  const { dbIdentity } = await getDatabases();

  const record = await dbIdentity.collection("apikeys").findOne({
    key,
    isActive: true,
  });

  if (!record) return { isValid: false };

  return {
    isValid: true,
    keyId: record._id.toString(),
    organisationId: record.organisationId.toString(),
  };
}

