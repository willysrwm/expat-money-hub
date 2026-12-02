"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Header } from "./header";
import { Hero, Pillars, TrustSection, Footer } from "./sections";
import { CalculatorSection } from "./calculator";
import { GuidesSection } from "./guides";
import { NewsletterSection } from "./newsletter";
import { articleBySlug } from "@/lib/data/articles";

type View = { type: "home" } | { type: "guide"; slug: string };

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function viewFromHash(hash: string): View {
  const guideMatch = hash.match(/^#\/guide\/([\w-]+)$/);
  if (guideMatch && articleBySlug(guideMatch[1])) {
    return { type: "guide", slug: guideMatch[1] };
  }
  return { type: "home" };
}

export default function App() {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => ""
  );
  const view = useMemo(() => viewFromHash(hash), [hash]);
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = useCallback(
    (id: string) => {
      if (view.type !== "home") {
        window.location.hash = "";
        // wait for the home view to re-render, then scroll
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveSection(id);
        }, 80);
        return;
      }
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    },
    [view.type]
  );

  const openArticle = useCallback((slug: string | null) => {
    if (slug) {
      window.location.hash = `/guide/${slug}`;
      window.scrollTo({ top: 0 });
    } else {
      window.location.hash = "";
      setTimeout(() => document.getElementById("guides")?.scrollIntoView({ behavior: "smooth" }), 60);
    }
  }, []);

  // Track which section is in view (scroll spy) — home view only
  useEffect(() => {
    if (view.type !== "home") return;
    const ids = ["home", "calculator", "guides", "trust", "newsletter"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [view.type]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onNavigate={scrollToSection} activeSection={activeSection} />
      <main className="flex-1">
        {view.type === "guide" ? (
          <GuidesSection openSlug={view.slug} onOpenArticle={openArticle} />
        ) : (
          <>
            <Hero onNavigate={scrollToSection} />
            <Pillars />
            <CalculatorSection />
            <GuidesSection openSlug={null} onOpenArticle={openArticle} />
            <TrustSection />
            <NewsletterSection />
          </>
        )}
      </main>
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
