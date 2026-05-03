import { Redis } from 'ioredis';
import { env } from '../../../env.js';

function createRedisConnection(name) {
  const client = new Redis({
    port: +env.REDIS_PORT,
    host: env.REDIS_HOST,
    lazyConnect: true
  });

  client.on('connect', () => console.log(`[Redis] ${name} connected`));
  client.on('error', (err) => console.error(`[Redis] ${name} error:`, err));

  return client;
}

export const redis = createRedisConnection("redis-r/w");
export const publisher = createRedisConnection("publisher");
export const subscriber = createRedisConnection("subscriber");

export async function connectRedis() {
  if (publisher.status === 'wait') await publisher.connect();
  if (subscriber.status === 'wait') await subscriber.connect();
  if (redis.status === 'wait') await redis.connect();
}