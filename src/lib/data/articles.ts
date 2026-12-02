import { PARTNERS } from "./affiliates";

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "cta"; partnerId: string; heading: string; text: string; buttonLabel: string }
  | { type: "tip"; text: string }
  | { type: "faq"; items: { q: string; a: string }[] };

export type Article = {
  slug: string;
  title: string;
  metaDescription: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  readMinutes: number;
  updated: string;
  blocks: ArticleBlock[];
};

export const ARTICLES: Article[] = [
  {
    slug: "us-bank-account-new-arrivals-no-credit-history",
    title: "US Bank Account for New Arrivals: 7 Realistic Options With No Credit History",
    metaDescription:
      "Just moved to the US and have no credit history? Here are 7 realistic ways to get a working bank account, what documents you need, and which mistakes to avoid.",
    targetKeyword: "us bank account for new arrivals no credit history",
    secondaryKeywords: [
      "open us bank account without ssn",
      "best bank account for expats in the us",
      "no credit history bank account usa",
    ],
    readMinutes: 8,
    updated: "November 2026",
    blocks: [
      {
        type: "p",
        text: "You have just landed in the United States, your paperwork is still in progress, and every bank website seems to ask for a Social Security Number, a credit score, or both. The good news: you do not need a credit history to hold money safely in the US. Credit history matters for loans and credit cards, not for the basic account you need to receive your salary and pay rent. This guide walks through the realistic options, in the order most newcomers actually use them.",
      },
      { type: "h2", text: "Why it feels hard (and why it is not)" },
      {
        type: "p",
        text: "US banks traditionally screen applicants using two layers: identity verification (KYC), which is mandatory for everyone, and credit checks, which only matter for credit products. A checking or savings account normally requires the first layer only. The friction you feel comes from documents: providers each define \"US resident\" slightly differently, and some ask for an SSN or ITIN as part of their onboarding, while others accept a passport and a local address. None of this is about your creditworthiness.",
      },
      { type: "h2", text: "What documents you should prepare first" },
      {
        type: "list",
        items: [
          "Passport (and visa or entry stamp if applicable) — the universal identity document.",
          "Proof of US address: lease, utility bill, or an employer letter. This is the document newcomers miss most often.",
          "A second form of ID if you have one (national ID, driver's license from your home country).",
          "Your SSN or ITIN if you already have one — it removes most friction, but it is not always required.",
          "An initial deposit method: money already in a multi-currency account beats carrying cash.",
        ],
      },
      {
        type: "tip",
        text: "Practical order of operations: open a multi-currency account first (option 1 below), use it to fund everything else, and only then apply to US institutions that require more paperwork.",
      },
      { type: "h2", text: "The 7 options, from fastest to most complete" },
      { type: "h3", text: "1. A multi-currency account (Wise) as your landing account" },
      {
        type: "p",
        text: "A Wise account is not a US bank account, but it solves the first-week problem: hold USD alongside 40+ currencies, receive payments, and convert at the mid-market rate with transparent fees. Identity checks are digital and, in most cases, a passport plus proof of address is enough — Wise is widely used by people who do not yet have an SSN. It is our default first recommendation because it keeps your money usable while you handle US paperwork.",
      },
      {
        type: "cta",
        partnerId: "wise",
        heading: "Our pick for the first-week account",
        text: "Wise lets you hold and convert USD and 40+ currencies at the mid-market rate, with fees shown upfront.",
        buttonLabel: "Check Wise eligibility",
      },
      { type: "h3", text: "2. A global neobank (Revolut) for everyday spending" },
      {
        type: "p",
        text: "Revolut offers a US account with card, budgeting and transfers. US onboarding asks for a US address and identity verification, and — depending on the features you activate — a Social Security Number or ITIN may be requested. If yours is still in process, start with option 1 and apply here once your documents are ready. Full eligibility details and current requirements are in our dedicated Revolut guide below.",
      },
      { type: "h3", text: "3–4. US neobanks built for simplicity (SoFi and similar)" },
      {
        type: "p",
        text: "App-based US institutions such as SoFi bundle checking, savings and investing with no monthly account fees. They are genuinely beginner-friendly, but they are full US financial institutions: expect to provide an SSN or ITIN during signup. Once your number arrives, they become one of the smoothest accounts to run day to day.",
      },
      {
        type: "cta",
        partnerId: "sofi",
        heading: "Once your SSN/ITIN is ready",
        text: "SoFi combines checking, savings and investing in one app with no account fees on its core services.",
        buttonLabel: "See SoFi's current offer",
      },
      { type: "h3", text: "5–6. Traditional banks with newcomer-friendly branches" },
      {
        type: "p",
        text: "Large retail banks (the names everyone knows) still have one advantage: you can walk into a branch with your passport and lease and let a human handle the paperwork. Several major banks offer accounts specifically marketed to international customers or students, sometimes with a local-address requirement and a monthly fee that is waived under simple conditions (direct deposit, minimum balance). Call ahead and ask exactly which documents their branch accepts for newcomers — policies differ from state to state.",
      },
      { type: "h3", text: "7. A credit-union account for the long run" },
      {
        type: "p",
        text: "Credit unions are member-owned, often accept alternative identification more flexibly than big banks, and charge fewer fees. Membership is usually tied to where you live or work, which makes them a good second account once your address is stable. They rarely appear in \"best bank\" lists because they do not advertise — which is exactly why locals like them.",
      },
      { type: "h2", text: "Comparison at a glance" },
      {
        type: "table",
        head: ["Option", "SSN/ITIN often required?", "Best for", "Speed"],
        rows: [
          ["Wise (multi-currency)", "Usually not for the base account", "First weeks, receiving money from abroad", "Same day"],
          ["Revolut (US)", "Sometimes, per feature", "Everyday card spending", "1–3 days"],
          ["SoFi and similar neobanks", "Yes", "Long-term US banking", "1–3 days"],
          ["Traditional bank (branch)", "Varies", "Cash deposits, in-person help", "Same week"],
          ["Credit union", "Varies", "Low-fee everyday banking", "Same week"],
        ],
      },
      { type: "h2", text: "Mistakes that cost newcomers money" },
      {
        type: "list",
        items: [
          "Letting a salary arrive in cash because \"no bank would take me\" — a landing account fixes this in days, not months.",
          "Converting large amounts at airport rates or via unregulated exchangers — the FX margin alone is often 2–4%.",
          "Applying for credit cards before building 6 months of account history — rejections also leave traces on your file.",
          "Ignoring the monthly fee conditions — a $12/month fee is $144/year for nothing.",
        ],
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Can I open a US account before I physically arrive?",
            a: "Traditional banks usually require in-person identity verification. Digital providers like Wise are designed exactly for this phase: you can open and fund the account from abroad, then use it immediately on arrival.",
          },
          {
            q: "Is my money safe in a neobank?",
            a: "Check two things on the provider's official site: FDIC insurance through partner banks (standard for US neobanks) and the legal entity operating your account. Both Wise and established US neobanks publish this information clearly.",
          },
          {
            q: "Will opening these accounts build my credit score?",
            a: "No — account activity is not reported to credit bureaus. Credit building starts with products like secured cards or credit-builder loans once your SSN/ITIN exists.",
          },
        ],
      },
    ],
  },
  {
    slug: "wise-vs-traditional-bank-transfer-fees",
    title: "Wise vs. Traditional Banks: What International Transfers Really Cost (2026)",
    metaDescription:
      "Wire fees, hidden FX margins, correspondent bank charges: see the real cost of an international transfer through a bank vs Wise, with a worked $5,000 example.",
    targetKeyword: "wise vs traditional bank transfer fees",
    secondaryKeywords: [
      "international transfer hidden fees",
      "bank wire vs wise cost",
      "cheapest way to send money abroad",
    ],
    readMinutes: 6,
    updated: "November 2026",
    blocks: [
      {
        type: "p",
        text: "The most expensive part of an international transfer is usually not the fee you are shown — it is the one you are not. Traditional banks make money on the exchange rate margin, a percentage quietly added on top of the \"free\" or low-fee wire. Multiply that by every transfer you make as an expat and the difference becomes a monthly budget line. Here is how to see it, measure it, and avoid it.",
      },
      { type: "h2", text: "The three layers of a bank transfer cost" },
      {
        type: "list",
        items: [
          "The wire fee: the visible cost, typically $15–$35 per international transfer, sometimes free for premium accounts.",
          "The FX margin: the hidden cost — most banks add 1–3% on top of the mid-market exchange rate. On $10,000, that is $100–$300.",
          "Correspondent bank fees: intermediary banks may take $10–$25 along the way, often deducted from what the recipient actually receives.",
        ],
      },
      {
        type: "p",
        text: "Modern multi-currency providers like Wise attack all three layers: transfers are priced as a small fixed fee plus a transparent percentage (typically well under 1% on major corridors), the exchange rate is the mid-market rate you can verify on any currency site, and there are no surprise intermediary deductions.",
      },
      { type: "h2", text: "A worked example: sending $5,000 US to Europe" },
      {
        type: "table",
        head: ["Cost layer", "Traditional bank (estimate)", "Wise (estimate)"],
        rows: [
          ["Wire / fixed fee", "$25.00", "$0.60"],
          ["FX margin (2% vs ~0.45%)", "$100.00", "$22.50"],
          ["Correspondent fees", "up to $15.00", "$0.00"],
          ["Total cost", "≈ $125–140", "≈ $23"],
        ],
      },
      {
        type: "p",
        text: "On a single $5,000 transfer, the traditional route can cost five times more — roughly $100 lost per transfer at typical margins. A family making one transfer a month loses a new phone every year without ever seeing a single fee on a statement. Use our calculator above to run your own amounts and corridor: the headline is free, and the full breakdown unlocks with the free newsletter.",
      },
      {
        type: "cta",
        partnerId: "wise",
        heading: "See your real quote before sending",
        text: "Wise shows the exact fee and the guaranteed mid-market rate before you confirm any transfer — no estimate games.",
        buttonLabel: "Get a live quote on Wise",
      },
      { type: "h2", text: "When a traditional bank is still the right choice" },
      {
        type: "p",
        text: "Fairness matters: for very large, regulated transfers (property purchases, business settlements), a bank gives you a named contact, same-day SWIFT tracking and a paper trail your lawyer may require. For cash deposits and local banking, you need a bank account anyway. The rational setup most expats land on: keep the bank for local banking, and route international conversions through a transparent provider.",
      },
      { type: "h2", text: "How to verify the margin your bank charges" },
      {
        type: "list",
        items: [
          "Note the exchange rate your bank quotes for a transfer.",
          "Compare it to the mid-market rate published the same minute (any live currency site).",
          "The gap between the two, as a percentage, is the margin — multiply it by your yearly transfer volume.",
          "Ask the bank for the \"all-in rate\" in writing; vague answers are themselves informative.",
        ],
      },
      {
        type: "tip",
        text: "Banks sometimes waive wire fees for premium accounts but keep the FX margin. Always compare total cost, not the advertised line item.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Is Wise safe for large amounts?",
            a: "Wise is a regulated financial institution in each market it operates in and safeguards client funds per local rules. For very large one-off transfers, some users split amounts across providers; always check the official safeguarding page.",
          },
          {
            q: "Why do fees differ by corridor?",
            a: "Pricing reflects local payment rails: a transfer inside SEPA Europe costs cents, while corridors relying on SWIFT cost more. The provider's calculator shows the exact figure per corridor before you commit.",
          },
        ],
      },
    ],
  },
  {
    slug: "revolut-without-credit-history-newcomer-guide",
    title: "Can You Get Revolut Without a Credit History? A Newcomer's Eligibility Guide",
    metaDescription:
      "Does Revolut require a credit history or SSN? What newcomers to the US and UK actually need to sign up, plus the common reasons applications stall.",
    targetKeyword: "can i get revolut without credit history",
    secondaryKeywords: [
      "revolut eligibility newcomers",
      "revolut without ssn",
      "revolut for expats requirements",
    ],
    readMinutes: 5,
    updated: "November 2026",
    blocks: [
      {
        type: "p",
        text: "\"Do I need a credit score to open Revolut?\" is one of the first questions every newcomer asks — and the short answer is no. Revolut is a spending account, not a lender: opening it is an identity-verification process (KYC), not a credit decision. What trips people up is not the credit check that does not exist, but the identity and residency requirements that do. Here is exactly what to expect.",
      },
      { type: "h2", text: "KYC vs credit check: the distinction that matters" },
      {
        type: "p",
        text: "A credit check asks: how have you handled debt? A KYC check asks: who are you and where do you live? Payment accounts like Revolut, Wise or a standard checking account run the second, not the first. Your empty credit file is irrelevant here. What must be real: your identity document, your address, and (for some US features) your tax identification number.",
      },
      { type: "h2", text: "What Revolut asks for, country by country" },
      {
        type: "table",
        head: ["Residence", "Core requirements", "Credit history needed?"],
        rows: [
          ["United States", "US address, government ID, SSN or ITIN may be requested for full features", "No"],
          ["United Kingdom", "UK address, passport or BRP", "No"],
          ["European Union", "EU address, national ID or passport", "No"],
          ["Other supported countries", "Local ID + address per Revolut's country list", "No"],
        ],
      },
      {
        type: "p",
        text: "Note the pattern: identity and address everywhere; tax ID mostly for the US. Availability of the product itself varies by country — Revolut's official site lists supported countries, and features differ between regions.",
      },
      { type: "h2", text: "Step-by-step: signing up as a newcomer" },
      {
        type: "list",
        items: [
          "Download the app and start registration with your legal name exactly as on your ID.",
          "Verify identity with a valid passport or national ID — photos must be uncropped and glare-free.",
          "Enter your current address; a hotel address will usually fail, a lease or employer letter address passes.",
          "If prompted for SSN/ITIN and you do not have one yet, check which features remain available; you can complete verification later once the number arrives.",
          "Order the physical card only after the digital card works — it ships only to your verified address.",
        ],
      },
      {
        type: "cta",
        partnerId: "revolut",
        heading: "Ready to try?",
        text: "Check eligibility and current sign-up requirements directly on Revolut's official site — takes about 10 minutes.",
        buttonLabel: "Open Revolut's official page",
      },
      { type: "h2", text: "The 4 common reasons applications stall" },
      {
        type: "list",
        items: [
          "Name mismatch: nickname on the app vs full legal name on the passport.",
          "Address proof that cannot be verified (temporary accommodation).",
          "Blurred or cropped ID photos — the automated check rejects them instantly.",
          "Applying from outside the service area, e.g. registering with a US app while still living abroad without US residency.",
        ],
      },
      {
        type: "tip",
        text: "If your US paperwork is not ready yet, open a multi-currency account first and add Revolut later. Our guide to US accounts for new arrivals covers the order of operations.",
      },
      { type: "h2", text: "FAQ" },
      {
        type: "faq",
        items: [
          {
            q: "Does Revolut check my credit score?",
            a: "Not for the standard account. Only certain credit products (like credit features or loans where offered) involve credit checks.",
          },
          {
            q: "Can I open Revolut before moving?",
            a: "You can register only in countries where Revolut operates and with a verifiable address there. Most newcomers open their first multi-currency account internationally, then add local options after arrival.",
          },
          {
            q: "Is Revolut a bank?",
            a: "It depends on the region: in the EU it operates under a banking licence; in the US, money features are provided with partner banks and eligibility is disclosed on their official site. Either way, opening the account is a KYC process, not a credit one.",
          },
        ],
      },
    ],
  },
];

export function articleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
