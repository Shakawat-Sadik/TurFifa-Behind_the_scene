// Prisma CLI configuration (Prisma 7).
//
// IMPORTANT: this file configures the *CLI* — `prisma migrate`, `prisma studio`,
// `prisma db push`. It deliberately uses DIRECT_URL (Supabase's session-mode
// pooler), because schema migrations need session-level operations that a
// transaction-mode pooler cannot provide.
//
// Runtime queries are a separate path: src/lib/prisma.ts instantiates
// PrismaClient with the PrismaPg adapter over DATABASE_URL (transaction-mode
// pooler), which is the right choice for pooled application traffic.
//
// See Turfifa-PRD.md §1 for the full rationale.
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DIRECT_URL"],
  },
});
