import { PrismaClient } from "@/generated/prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const isDevMock =
  process.env.NEXT_PUBLIC_DEV_MODE === "true" ||
  process.env.FRIENDGAME_DEV_MODE === "true";

let prismaClient: PrismaClient;

if (!isDevMock) {
  const globalForPrisma = globalThis as unknown as {
    prisma?: PrismaClient;
  };

  prismaClient =
    globalForPrisma.prisma ??
    new PrismaClient({
      log:
        process.env.NODE_ENV === "development"
          ? ["query", "error", "warn"]
          : ["error"],
    });

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prismaClient;
  }
} else {
  // In dev mock mode we never actually hit the database,
  // so this is a harmless placeholder.
  prismaClient = {} as PrismaClient;
}

export const prisma = prismaClient;

