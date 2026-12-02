import { ExternalLink, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PARTNERS } from "@/lib/data/affiliates";

type Props = {
  partnerId: string;
  label: string;
  variant?: "default" | "outline" | "secondary";
  className?: string;
};

export function AffiliateButton({ partnerId, label, variant = "default", className }: Props) {
  const partner = PARTNERS[partnerId];
  if (!partner) return null;

  const isPlaceholder = partner.affiliateUrl.includes("YOUR_");

  return (
    <span className={className}>
      <Button asChild variant={variant} className="w-full sm:w-auto">
        <a
          href={partner.affiliateUrl}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          aria-label={`${label} — ${partner.name} partner link`}
        >
          {label}
          <ExternalLink className="ml-2 size-4" aria-hidden />
        </a>
      </Button>
      <span className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
        <BadgeCheck className="size-3 shrink-0" aria-hidden />
        Partner link ({partner.name}) — we may earn a commission at no cost to you.
      </span>
    </span>
  );
}
