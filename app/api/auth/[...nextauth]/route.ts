// app/api/auth/[...nextauth]/route.ts

import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) throw new Error("Missing MONGO_URI env variable");

if (mongoose.connection.readyState === 0) {
  mongoose.connect(MONGO_URI, { bufferCommands: false });
}

const UserSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  hashedPassword: String,
  role: String,
  organisationId: mongoose.Schema.Types.ObjectId,
  credits: Number,
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: { email: {}, password: {} },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await User.findOne({ email: credentials.email });

        if (!user) return null;

        const validPassword = await bcrypt.compare(
          credentials.password,
          user.hashedPassword
        );

        if (!validPassword) return null;

        return {
          id: user._id.toString(),
          email: user.email,
          organisationId: user.organisationId.toString(),
          credits: user.credits,
          role: user.role,
        };
      },
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.organisationId = user.organisationId;
        token.credits = user.credits;   // ✅ FIX: SEND CREDITS INTO TOKEN
        token.role = user.role;
      }
      return token;
    },

    async session({ session, token }) {
      session.user = session.user || {};
      session.user.id = token.id;
      session.user.email = token.email;
      session.user.organisationId = token.organisationId;
      session.user.credits = token.credits;   // ✅ FIX: SESSION NOW RECEIVES CREDITS
      session.user.role = token.role;
      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

