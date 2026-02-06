"use client";

import { createClient } from "@/utils/supabase/client";
import { useState } from "react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGitHubLogin = async () => {
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${window.location.origin}/admin/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md flex flex-col gap-4 p-8 rounded-2xl border border-accent-light/20">
        <h1 className="text-2xl font-semibold text-center">
          wait a minute... who are you?
        </h1>

        {error && <p className="text-sm text-red-600 text-center">{error}</p>}

        <button
          onClick={handleGitHubLogin}
          disabled={loading}
          className="w-full px-4 py-2 rounded-lg bg-accent-light text-background text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Redirecting..." : "Sign in with GitHub"}
        </button>
      </div>
    </div>
  );
}
