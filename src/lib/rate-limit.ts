// Memory store fallback for local development or when Redis is not configured
const memoryStore = new Map<string, { count: number; resetAt: number }>();

// Periodically clean up expired memory store entries to prevent memory leaks
if (typeof globalThis !== 'undefined') {
  const global = globalThis as any;
  if (!global._memoryStoreCleanupInterval) {
    global._memoryStoreCleanupInterval = setInterval(() => {
      const now = Date.now();
      for (const [key, record] of memoryStore.entries()) {
        if (record.resetAt < now) {
          memoryStore.delete(key);
        }
      }
    }, 60_000);
  }
}

export async function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const nowMs = Date.now();

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  // Option A: Upstash Redis (Serverless-friendly key-value pipeline)
  if (redisUrl && redisToken) {
    try {
      const cleanUrl = redisUrl.replace(/\/$/, "");
      const redisKey = `ratelimit:${key}`;

      // Pipeline execution: increment and get TTL in one single roundtrip
      const res = await fetch(`${cleanUrl}/pipeline`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redisToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify([
          ['INCR', redisKey],
          ['TTL', redisKey]
        ]),
        // Short timeout to prevent email/API latency if Upstash is degraded
        signal: AbortSignal.timeout(3000)
      });

      if (!res.ok) throw new Error(`Upstash response error: ${res.statusText}`);

      const results = await res.json();
      const count = Number(results[0]?.result ?? 1);
      const ttl = Number(results[1]?.result ?? -1);

      // If this is the first increment (or key lacks expiration), set the TTL
      if (count === 1 || ttl === -1) {
        await fetch(`${cleanUrl}/EXPIRE`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${redisToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify([redisKey, Math.ceil(windowMs / 1000)])
        });
      }

      return { allowed: count <= limit };
    } catch (err) {
      console.error('[rateLimit:upstash_failed_using_memory_fallback]', err);
      // Fallback seamlessly to memory store
    }
  }

  // Option B: High-Performance Memory Cache (0 DB queries, fast fallback)
  const record = memoryStore.get(key);
  if (!record || record.resetAt < nowMs) {
    memoryStore.set(key, {
      count: 1,
      resetAt: nowMs + windowMs
    });
    return { allowed: true };
  }

  record.count += 1;
  return { allowed: record.count <= limit };
}

