// src/lib/models.ts
import mongoose, { Schema, Model, models } from "mongoose";

export interface IUser {
  _id?: string;
  email: string;
  password: string;
  organisationId?: string;
  createdAt?: Date;
}

export interface IOrganisation {
  _id?: string;
  name: string;
  createdAt?: Date;
}

//
// --- USER MODEL ---
//
const UserSchema = new Schema<IUser>(
  {
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    organisationId: { type: Schema.Types.ObjectId, ref: "Organisation" },
  },
  { timestamps: true }
);

// Turbopack-safe getter
export const User: Model<IUser> =
  models.User || mongoose.model<IUser>("User", UserSchema);


//
// --- ORGANISATION MODEL ---
//
const OrganisationSchema = new Schema<IOrganisation>(
  {
    name: { type: String, required: true },
  },
  { timestamps: true }
);

export const Organisation: Model<IOrganisation> =
  models.Organisation ||
  mongoose.model<IOrganisation>("Organisation", OrganisationSchema);


//
// ---- OPTIONAL: HELPER TO ENSURE MODELS NEVER RETURN NULL ----
//
export const getModels = () => ({
  User,
  Organisation,
});

