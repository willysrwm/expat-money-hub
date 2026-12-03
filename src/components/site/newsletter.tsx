"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, Gift, Loader2, MailCheck } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useSubscribe } from "./use-subscribe";

export function NewsletterSection() {
  const { subscribe, loading } = useSubscribe();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const result = await subscribe(email, "newsletter-section");
    if (result.ok) {
      setDone(true);
    } else {
      setError(result.error ?? "Please try again in a moment.");
    }
  };

  return (
    <section id="newsletter" className="scroll-mt-20 px-4 py-14">
      <div className="mx-auto max-w-2xl">
        <Card className="border-primary/30 bg-gradient-to-br from-primary/10 via-background to-background">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 grid size-12 place-items-center rounded-full bg-primary/15 text-primary">
              <Gift className="size-6" aria-hidden />
            </div>
            <CardTitle className="text-xl sm:text-2xl">The Expat Money Starter Kit</CardTitle>
            <CardDescription className="text-base">
              One free email when you join, then one short update per month: new guides, fee
              changes that matter, and eligibility rules worth knowing. No spam, unsubscribe anytime.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {done ? (
              <div
                role="status"
                className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-4 py-5 text-center"
              >
                <MailCheck className="size-6 text-primary" aria-hidden />
                <p className="text-sm font-semibold text-primary">You're on the list — thank you!</p>
                <p className="text-sm text-muted-foreground">
                  Check your inbox: your Expat Money Starter Kit is on its way.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {error && (
                  <Alert variant="destructive" role="alert">
                    <AlertCircle className="size-4" aria-hidden />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row" aria-label="Newsletter signup">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Your email address
                  </label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={error ? true : undefined}
                    className="h-11 flex-1"
                  />
                  <Button type="submit" disabled={loading} className="h-11">
                    {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : "Get the free kit"}
                  </Button>
                </form>
              </div>
            )}
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Join readers who landed in the US, UK and EU and set up their money in the right order.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
