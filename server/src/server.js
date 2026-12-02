import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';

import apiRoutes from './routes.js';
import { seedPortfolio } from './seed.js';

const required = [
  'MONGO_URI',
  'JWT_SECRET',
  'ADMIN_USERNAME',
  'ADMIN_PASSWORD'
];

const missing = required.filter((key) => !process.env[key]);

if (missing.length) {
  throw new Error(
    `Missing server environment values: ${missing.join(', ')}`
  );
}

const app = express();

// ----------------------------------
// CORS CONFIGURATION
// ----------------------------------

const allowedOrigins = [
  'http://localhost:5173',
  'https://shivam-portfolio-one-rust.vercel.app',
  'https://shivam-portfolio-rj86gnnms-victus23.vercel.app',
  ...(process.env.CLIENT_ORIGIN ? [process.env.CLIENT_ORIGIN.replace(/\/$/, '')] : [])
];

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.error('Blocked CORS origin:', origin);

    return callback(new Error('Not allowed by CORS'));
  },

  credentials: true,

  methods: [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE',
    'OPTIONS'
  ],

  allowedHeaders: [
    'Content-Type',
    'Authorization'
  ]
};

// Register CORS before other middleware and routes.
app.use(cors(corsOptions));

// ----------------------------------
// SECURITY & MIDDLEWARE
// ----------------------------------

app.disable('x-powered-by');

app.use(helmet());

app.use(express.json({
  limit: '32kb'
}));

app.use(cookieParser());

// ----------------------------------
// HEALTH CHECK
// ----------------------------------

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok'
  });
});

// ----------------------------------
// API ROUTES
// ----------------------------------

app.use('/api', apiRoutes);

// ----------------------------------
// ERROR HANDLING
// ----------------------------------

app.use((error, req, res, next) => {
  console.error('SERVER ERROR:', error);

  if (res.headersSent) {
    return next(error);
  }

  res.status(error.message === 'Not allowed by CORS' ? 403 : 500)
    .json({
      message: error.message === 'Not allowed by CORS'
        ? 'Origin not allowed.'
        : 'Something went wrong. Please try again.'
    });
});

// ----------------------------------
// DATABASE & SERVER
// ----------------------------------

const port = Number(process.env.PORT) || 5000;

await mongoose.connect(process.env.MONGO_URI);

console.log('MongoDB connected successfully.');

await seedPortfolio();

app.listen(port, () => {
  console.log(`Portfolio API listening on port ${port}`);
});
