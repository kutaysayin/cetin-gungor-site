/* Prisma client singleton — tekli baglanti yonetimi */
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { DEMO_MODU, ORNEK_EPOSTALAR } from "./demo";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const url = process.env.DIRECT_DATABASE_URL || process.env.DATABASE_URL;
  const adapter = new PrismaPg({ connectionString: url });
  const client = new PrismaClient({ adapter });
  return (DEMO_MODU ? yalnizOrnekKisiler(client) : client) as unknown as PrismaClient;
}

/** Tanitim girisi herkese acik: panelde yalniz ornek kisiler listelenir, sonradan eklenmis gercek bir kayit gorunmez. */
function yalnizOrnekKisiler(client: PrismaClient) {
  const ornek = { email: { in: ORNEK_EPOSTALAR } };
  return client.$extends({
    query: {
      user: {
        findMany: ({ args, query }) => query({ ...args, where: { AND: [args.where ?? {}, ornek] } }),
        count: ({ args, query }) => query({ ...args, where: { AND: [args.where ?? {}, ornek] } }),
      },
      contactMessage: {
        findMany: ({ args, query }) => query({ ...args, where: { AND: [args.where ?? {}, ornek] } }),
        count: ({ args, query }) => query({ ...args, where: { AND: [args.where ?? {}, ornek] } }),
      },
      newsletter: {
        findMany: ({ args, query }) => query({ ...args, where: { AND: [args.where ?? {}, ornek] } }),
      },
    },
  });
}

export const prisma: PrismaClient = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
