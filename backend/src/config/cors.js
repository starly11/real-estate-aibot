const cors = require('cors');

const normalizeOrigin = (value) => (value ? value.replace(/\/$/, '').trim() : value);
const splitOrigins = (value) =>
  value
    ? value
        .split(',')
        .map((origin) => normalizeOrigin(origin))
        .filter(Boolean)
    : [];

const allowedOrigins = [
  ...splitOrigins(process.env.FRONTEND_URLS),
  normalizeOrigin(process.env.FRONTEND_URL),
  'http://localhost:5173',
  'http://localhost:3000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000',
].filter(Boolean);

module.exports = cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS: Origin ${origin} not allowed`));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});
