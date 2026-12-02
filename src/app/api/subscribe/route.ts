import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// On Vercel the database file lives in ephemeral /tmp, so the table may not
// exist yet on a fresh server instance — create it on first use.
let tableReady: Promise<unknown> | null = null;
function ensureSubscriberTable() {
  tableReady ??= db.$executeRawUnsafe(
    `CREATE TABLE IF NOT EXISTS "Subscriber" (
       "id" TEXT PRIMARY KEY NOT NULL,
       "email" TEXT NOT NULL UNIQUE,
       "source" TEXT NOT NULL DEFAULT 'website',
       "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
     )`
  );
  return tableReady;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const source = typeof body?.source === "string" ? body.source.slice(0, 60) : "website";

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }

    await ensureSubscriberTable();

    const subscriber = await db.subscriber.upsert({
      where: { email },
      create: { email, source },
      update: { source },
    });

    const count = await db.subscriber.count();
    return NextResponse.json({ ok: true, id: subscriber.id, count });
  } catch (error) {
    console.error("subscribe error:", error);
    return NextResponse.json(
      { ok: false, error: "Subscription service temporarily unavailable." },
      { status: 503 }
    );
  }
}

export async function GET() {
  try {
    const count = await db.$queryRaw`SELECT COUNT(*) as c FROM "Subscriber"`;
    const total = Array.isArray(count) && count.length > 0 ? Number((count[0] as { c: number }).c) : 0;
    return NextResponse.json({ ok: true, count: total });
  } catch {
    return NextResponse.json({ ok: true, count: 0 });
  }
}
