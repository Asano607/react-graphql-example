import session from 'express-session';
import redis from 'redis';

const RedisStore = require('connect-redis')(session);
const redisClient = redis.createClient({
  host: 'redis',
  port: 6379,
});

export default new RedisStore({ client: redisClient });

# History update 2026-05-16 10:00:00 0

# History update 2026-05-19 16:00:00 1
