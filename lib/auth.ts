// lib/auth.ts — FINAL WORKING VERSION

import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { getDatabases } from "@/lib/mongodb";  // ✅ FIXED

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // ✅ Load identity database
        const { dbIdentity } = await getDatabases();

        // Users live in rareearthminerals_identity.users
        const user = await dbIdentity.collection("users").findOne({
          email: credentials.email,
        });

        if (!user) {
          console.log("❌ User not found");
          return null;
        }

        const validPassword = await bcrypt.compare(
          credentials.password,
          user.hashedPassword
        );

        if (!validPassword) {
          console.log("❌ Invalid password");
          return null;
        }

        // ✅ What becomes part of the JWT
        return {
          id: user._id.toString(),
          email: user.email,
          organisationId: user.organisationId?.toString(),
          credits: user.credits ?? 0,
          role: user.role ?? "user",
        };
      },
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.organisationId = user.organisationId;
        token.credits = user.credits;
        token.role = user.role;
      }
      return token;
    },

    session({ session, token }) {
      session.user = session.user || {};
      session.user.id = token.id as string;
      session.user.email = token.email as string;
      session.user.organisationId = token.organisationId as string;
      session.user.credits = token.credits as number;
      session.user.role = token.role as string;
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  secret: process.env.NEXTauth_SECRET ?? process.env.NEXTAUTH_SECRET,
};

