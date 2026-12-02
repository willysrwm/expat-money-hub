"use client";

import { ArrowLeft, BookOpen, Clock3, Search } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ARTICLES, type Article, type ArticleBlock } from "@/lib/data/articles";
import { FTC_DISCLOSURE, NO_ADVICE_NOTICE } from "@/lib/data/affiliates";
import { SITE } from "@/lib/data/site";
import { AffiliateButton } from "./affiliate-button";

type Props = {
  openSlug: string | null;
  onOpenArticle: (slug: string | null) => void;
};

function Block({ block, onOpenCalculator }: { block: ArticleBlock; onOpenCalculator: () => void }) {
  switch (block.type) {
    case "p":
      return <p className="text-[15px] leading-7 text-foreground/90">{block.text}</p>;
    case "h2":
      return <h2 className="mt-8 text-xl font-bold tracking-tight sm:text-2xl">{block.text}</h2>;
    case "h3":
      return <h3 className="mt-6 text-lg font-semibold tracking-tight">{block.text}</h3>;
    case "list":
      return (
        <ul className="my-2 space-y-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2 text-[15px] leading-7 text-foreground/90">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="my-4 overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[420px] text-sm">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                {block.head.map((h, i) => (
                  <th key={i} className="px-3 py-2.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-b last:border-0">
                  {row.map((cell, j) => (
                    <td key={j} className="px-3 py-2.5 text-foreground/90">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta":
      return (
        <Card className="my-6 border-primary/30 bg-primary/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">{block.heading}</CardTitle>
            <CardDescription>{block.text}</CardDescription>
          </CardHeader>
          <CardContent>
            <AffiliateButton partnerId={block.partnerId} label={block.buttonLabel} />
          </CardContent>
        </Card>
      );
    case "tip":
      return (
        <div className="my-4 rounded-lg border-l-4 border-primary bg-primary/10 p-4 text-[15px] leading-7">
          {block.text}
        </div>
      );
    case "faq":
      return (
        <Accordion type="single" collapsible className="mt-2">
          {block.items.map((item, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left text-[15px] font-medium">{item.q}</AccordionTrigger>
              <AccordionContent className="text-[15px] leading-7 text-foreground/90">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      );
    default:
      return null;
  }
}

function ArticleView({
  article,
  onBack,
  onOpenCalculator,
}: {
  article: Article;
  onBack: () => void;
  onOpenCalculator: () => void;
}) {
  const h2s = article.blocks.filter((b): b is Extract<ArticleBlock, { type: "h2" }> => b.type === "h2");

  return (
    <article className="mx-auto max-w-3xl px-4 pb-16 pt-8">
      <Button variant="ghost" size="sm" onClick={onBack} className="mb-6 -ml-2 text-muted-foreground">
        <ArrowLeft className="mr-1 size-4" aria-hidden />
        All guides
      </Button>

      <Badge variant="secondary" className="mb-3">
        <BookOpen className="mr-1 size-3" aria-hidden />
        Guide · {article.readMinutes} min read
      </Badge>
      <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{article.title}</h1>
      <p className="mt-2 text-xs text-muted-foreground">
        By {SITE.author} · Updated {article.updated} · Fact-checked against official provider pages
      </p>

      <Alert className="mt-5">
        <AlertDescription className="text-xs leading-relaxed text-muted-foreground">
          {FTC_DISCLOSURE} {NO_ADVICE_NOTICE}
        </AlertDescription>
      </Alert>

      <div className="mt-6 space-y-4">
        {article.blocks.map((block, i) => (
          <Block key={i} block={block} onOpenCalculator={onOpenCalculator} />
        ))}
      </div>

      <div className="mt-10 rounded-xl border bg-muted/40 p-5">
        <p className="text-sm font-semibold">Found this useful?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Join the free newsletter: one short email per month with fee changes, eligibility updates
          and new guides — written for people starting their money life abroad.
        </p>
        <Button className="mt-3" onClick={() => document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" })}>
          Get the Expat Money Starter Kit
        </Button>
      </div>
    </article>
  );
}

export function GuidesSection({ openSlug, onOpenArticle }: Props) {
  if (openSlug) {
    const article = ARTICLES.find((a) => a.slug === openSlug);
    if (article) {
      return (
        <ArticleView
          article={article}
          onBack={() => onOpenArticle(null)}
          onOpenCalculator={() => onOpenArticle(null)}
        />
      );
    }
  }

  return (
    <section id="guides" className="scroll-mt-20 px-4 py-14">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <h2 className="flex items-center justify-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
            <Search className="size-6 text-primary" aria-hidden />
            Guides for New Arrivals
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Every guide answers one specific question newcomers actually Google — tested against
            official provider documentation, no fluff.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {ARTICLES.map((article) => (
            <Card
              key={article.slug}
              className="group cursor-pointer pt-0 transition-shadow hover:shadow-md"
              onClick={() => onOpenArticle(article.slug)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpenArticle(article.slug)}
              aria-label={`Read guide: ${article.title}`}
            >
              <CardHeader className="pb-3">
                <Badge variant="outline" className="w-fit text-[11px] font-normal text-muted-foreground">
                  {article.targetKeyword}
                </Badge>
                <CardTitle className="text-base leading-snug group-hover:text-primary">{article.title}</CardTitle>
              </CardHeader>
              <CardContent className="pb-5">
                <CardDescription className="line-clamp-3">{article.metaDescription}</CardDescription>
                <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock3 className="size-3" aria-hidden />
                  {article.readMinutes} min · Updated {article.updated}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New guides are published monthly — subscribers vote on the next topics in the newsletter.
        </p>
      </div>
    </section>
  );
}

export { ArticleView };
