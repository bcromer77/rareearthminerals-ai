"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/instrument");
  };

  return (
    <div className="min-h-screen bg-[#0C0F14] text-white flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8">
        <h1 className="text-3xl text-center font-semibold">
          Sign in to RareEarthMinerals.ai
        </h1>

        <form
          onSubmit={handleLogin}
          className="bg-[#13171F] rounded-xl border border-gray-800 p-8 shadow-xl space-y-6"
        >
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              className="w-full mt-1 p-2 bg-[#0F131A] border border-gray-700 rounded-md text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm text-gray-400">Password</label>
            <input
              type="password"
              className="w-full mt-1 p-2 bg-[#0F131A] border border-gray-700 rounded-md text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="text-red-400 text-sm p-2 rounded bg-red-500/10 border border-red-600/40">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 text-black py-2 rounded-md hover:bg-emerald-400 disabled:opacity-40"
          >
            {loading ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

