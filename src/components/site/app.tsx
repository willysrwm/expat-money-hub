"use client";

import { useCallback, useEffect, useState } from "react";
import { Header } from "./header";
import { Hero, Pillars, TrustSection, Footer } from "./sections";
import { CalculatorSection } from "./calculator";
import { GuidesSection } from "./guides";
import { NewsletterSection } from "./newsletter";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
  }, []);

  // Track which section is in view (scroll spy)
  useEffect(() => {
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
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header onNavigate={scrollToSection} activeSection={activeSection} />
      <main className="flex-1">
        <Hero onNavigate={scrollToSection} />
        <Pillars />
        <CalculatorSection />
        <GuidesSection />
        <TrustSection />
        <NewsletterSection />
      </main>
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
