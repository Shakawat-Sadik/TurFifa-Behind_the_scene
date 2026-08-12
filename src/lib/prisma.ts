import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

// Runtime database access. Uses DATABASE_URL — Supabase's transaction-mode
// pooler — which is the right target for pooled application traffic.
//
// Migrations and Prisma Studio deliberately do NOT come through here; the CLI
// reads DIRECT_URL from prisma.config.ts because schema changes need
// session-level operations a transaction pooler can't provide. See PRD §1.

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Copy it from the Supabase dashboard into .env.");
}

const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });
