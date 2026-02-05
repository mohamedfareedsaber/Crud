require('dotenv').config();
const http = require('http');
const cron = require('node-cron');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const { connectRedis } = require('./config/redis');
const { initSocket } = require('./config/socket');
const errorHandler = require('./middleware/errorHandler');
const { syncQuotaUsage } = require('./services/quotaService');
const UserSession = require('./models/UserSession');

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 60 * 1000, max: 120 }));

app.get('/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/routers', require('./routes/routerRoutes'));
app.use('/api/network-users', require('./routes/networkUserRoutes'));
app.use('/api/firewall', require('./routes/firewallRoutes'));
app.use('/api/web-filter', require('./routes/webFilterRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/backup', require('./routes/backupRoutes'));

app.use(errorHandler);

(async () => {
  await connectDB(process.env.MONGO_URI);
  connectRedis(process.env.REDIS_URL);

  const server = http.createServer(app);
  initSocket(server, { cors: { origin: process.env.CLIENT_ORIGIN } });

  // Periodic quota check: simulate session increments and auto-disconnect flag handling.
  cron.schedule('*/2 * * * *', async () => {
    const sessions = await UserSession.find({ endedAt: null }).limit(25);
    for (const s of sessions) {
      const deltaIn = Math.floor(Math.random() * 150000);
      const deltaOut = Math.floor(Math.random() * 120000);
      s.bytesIn += deltaIn;
      s.bytesOut += deltaOut;
      s.durationSeconds += 120;
      await s.save();
      await syncQuotaUsage(s.router, s.username, deltaIn, deltaOut, 120);
    }
  });

  const port = process.env.PORT || 5000;
  server.listen(port, () => console.log(`API listening on ${port}`));
})();
