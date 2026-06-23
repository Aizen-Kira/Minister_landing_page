import { prisma } from './prisma';

export async function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = new Date();
  const nowMs = now.getTime();

  try {
    const record = await prisma.rateLimit.findUnique({ where: { key } });

    if (!record || record.resetAt.getTime() < nowMs) {
      const resetAt = new Date(nowMs + windowMs);
      await prisma.rateLimit.upsert({
        where: { key },
        create: { key, count: 1, resetAt },
        update: { count: 1, resetAt }
      });
      return { allowed: true };
    }

    const nextCount = record.count + 1;
    await prisma.rateLimit.update({
      where: { key },
      data: { count: nextCount }
    });

    return { allowed: nextCount <= limit };
  } catch (err) {
    console.error('[rateLimit]', err);
    // Fallback to allowed on database failure to prevent lockouts
    return { allowed: true };
  }
}
