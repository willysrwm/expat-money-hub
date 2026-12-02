"use client";

import { useCallback, useState } from "react";
import { useToast } from "@/hooks/use-toast";

// Optional real email capture: create a free form at formspree.com, then set
// NEXT_PUBLIC_FORMSPREE_ENDPOINT in Vercel (Project -> Settings -> Environment
// Variables) to your form URL (https://formspree.io/f/XXXX). Until then the
// demo API records emails temporarily (Vercel storage is ephemeral).
const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export function useSubscribe() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const subscribe = useCallback(
    async (email: string, source: string): Promise<boolean> => {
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
          toast({
            title: "Subscription failed",
            description: data?.error ?? "Please try again in a moment.",
            variant: "destructive",
          });
          return false;
        }
        toast({
          title: "You're on the list!",
          description: "Thanks — your email has been registered for the Expat Money Starter Kit.",
        });
        return true;
      } catch {
        toast({
          title: "Connection error",
          description: "Could not reach the server. Please try again.",
          variant: "destructive",
        });
        return false;
      } finally {
        setLoading(false);
      }
    },
    [toast]
  );

  return { subscribe, loading };
}
