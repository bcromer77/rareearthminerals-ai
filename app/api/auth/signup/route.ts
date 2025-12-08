// src/app/api/auth/signup/route.ts

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { User, Organisation } from "@/lib/models";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { email, password, organisationName } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    // Ensure model is NOT null
    if (!User || typeof User.findOne !== "function") {
      return NextResponse.json(
        { error: "User model failed to load." },
        { status: 500 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists." },
        { status: 400 }
      );
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Create organisation if provided
    let organisationId = null;

    if (organisationName) {
      const org = await Organisation.create({ name: organisationName });
      organisationId = org._id;
    }

    // Create user
    const newUser = await User.create({
      email,
      password: hashed,
      organisationId,
    });

    return NextResponse.json(
      {
        message: "Signup successful",
        userId: newUser._id,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("Signup error:", err);
    return NextResponse.json(
      { error: "Server error", details: err.message },
      { status: 500 }
    );
  }
}

