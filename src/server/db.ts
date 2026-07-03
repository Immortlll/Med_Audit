import { env } from "~/env";
import { PrismaClient } from "../../generated/prisma";

const PRISMA_CLIENT_SCHEMA_VERSION = "field-governance-expressions-20260703";

const createPrismaClient = () =>
  new PrismaClient({
    log:
      env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
  prismaSchemaVersion: string | undefined;
};

export const db =
  globalForPrisma.prismaSchemaVersion === PRISMA_CLIENT_SCHEMA_VERSION
    ? (globalForPrisma.prisma ?? createPrismaClient())
    : createPrismaClient();

if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
  globalForPrisma.prismaSchemaVersion = PRISMA_CLIENT_SCHEMA_VERSION;
}
