"use client";

import { useCallback, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function useSubscribe() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const subscribe = useCallback(
    async (email: string, source: string): Promise<boolean> => {
      setLoading(true);
      try {
        const res = await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, source }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          toast({
            title: "Subscription failed",
            description: data.error ?? "Please try again in a moment.",
            variant: "destructive",
          });
          return false;
        }
        toast({
          title: "You're in! 🎉",
          description: "The Expat Money Starter Kit is on its way to your inbox.",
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
