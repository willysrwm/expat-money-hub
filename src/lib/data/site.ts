export const SITE = {
  name: "Expat Money Hub",
  tagline: "Banking, cards & investing guides for people starting fresh abroad",
  description:
    "Practical, tested guides for new arrivals and expats: open US bank accounts without credit history, avoid hidden transfer fees, and pick beginner-friendly brokers.",
  // TODO: replace with your real Vercel subdomain after deployment (e.g. https://expat-money-hub.vercel.app)
  url: "https://expat-money-hub.vercel.app",
  // TODO: buy this custom domain (~10 USD/year) as soon as first revenue arrives, then add it in Vercel → Settings → Domains
  plannedDomain: "expatmoneyhub.com",
  author: "The Expat Money Hub Team", // TODO: replace with your real author name (E-E-A-T matters for SEO)
  foundedYear: 2026,
  locale: "en_US",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "calculator", label: "Fee Calculator" },
  { id: "guides", label: "Guides" },
  { id: "trust", label: "How We Test" },
  { id: "newsletter", label: "Newsletter" },
] as const;
