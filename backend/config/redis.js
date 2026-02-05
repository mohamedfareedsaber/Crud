const Redis = require('ioredis');

let redisClient;

const connectRedis = (url) => {
  redisClient = new Redis(url, { maxRetriesPerRequest: 2 });
  redisClient.on('connect', () => console.log('Redis connected'));
  redisClient.on('error', (err) => console.error('Redis error:', err.message));
  return redisClient;
};

const getRedis = () => redisClient;

module.exports = { connectRedis, getRedis };
