import { PrismaClient } from '@prisma/client';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'], // اختياري: لعرض استعلامات قاعدة البيانات في الـ Terminal للمتابعة
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;