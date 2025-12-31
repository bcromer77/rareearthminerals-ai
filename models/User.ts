// models/User.ts

import mongoose, { Schema, Document, Types } from "mongoose";
import bcrypt from "bcrypt";

// -------------------------
// 1. Interface
// -------------------------
export interface IUser extends Document {
  email: string;
  hashedPassword: string;
  createdAt: Date;
  credits: number;
  role: "admin" | "reviewer" | "uploader";
  organisationId: Types.ObjectId;
  emailVerified: boolean;
  deleteRequestedAt?: Date;
  comparePassword: (password: string) => Promise<boolean>;
}

// -------------------------
// 2. Schema
// -------------------------
const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  hashedPassword: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  credits: { type: Number, default: 10, required: true },
  role: {
    type: String,
    enum: ["admin", "reviewer", "uploader"],
    default: "uploader",
    required: true,
  },
  organisationId: {
    type: Schema.Types.ObjectId,
    ref: "Organisation",
    required: true,
  },
  emailVerified: { type: Boolean, default: false },
  deleteRequestedAt: { type: Date, default: null },
});

// Hash on save
UserSchema.pre("save", async function (next) {
  if (this.isModified("hashedPassword")) {
    this.hashedPassword = await bcrypt.hash(this.hashedPassword, 10);
  }
  next();
});

// Password comparison
UserSchema.methods.comparePassword = async function (candidate: string) {
  return await bcrypt.compare(candidate, this.hashedPassword);
};

// -------------------------
// 3. SAFE EXPORT (Next.js hot reload safe)
// -------------------------
export const User =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export { UserSchema }; // <-- REQUIRED for your NextAuth import

