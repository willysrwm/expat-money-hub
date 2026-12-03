"use client";

import { useCallback, useState } from "react";

// Optional real email capture: create a free form at formspree.com, then set
// NEXT_PUBLIC_FORMSPREE_ENDPOINT in Vercel (Project -> Settings -> Environment
// Variables) to your form URL (https://formspree.io/f/XXXX). Until then the
// demo API records emails temporarily (Vercel storage is ephemeral).
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export type SubscribeResult = {
  ok: boolean;
  /** Set when ok is false — shown inline, inside the form that triggered the call. */
  error?: string;
};

export function useSubscribe() {
  const [loading, setLoading] = useState(false);

  const subscribe = useCallback(
    async (email: string, source: string): Promise<SubscribeResult> => {
      setLoading(true);
      try {
        const res = FORMSPREE_ENDPOINT
          ? await fetch(FORMSPREE_ENDPOINT, {
              method: "POST",
              headers: { Accept: "application/json", "Content-Type": "application/json" },
              body: JSON.stringify({ email, source }),
            })
          : await fetch("/api/subscribe", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email, source }),
            });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || (data && data.ok === false)) {
          return { ok: false, error: data?.error ?? "Please try again in a moment." };
        }
        return { ok: true };
      } catch {
        return { ok: false, error: "Could not reach the server. Please check your connection and try again." };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { subscribe, loading };
}
