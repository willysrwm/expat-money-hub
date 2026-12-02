import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Vercel serverless has an ephemeral, writable /tmp — use it in production.
// Locally (sandbox), keep the project database file.
const databaseUrl =
  process.env.DATABASE_URL ||
  (process.env.VERCEL ? 'file:/tmp/expat-money-hub.db' : 'file:./db/custom.db')

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: databaseUrl,
    log: ['query'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db