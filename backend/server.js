import './config/env.js';

import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import savedPostRoutes from './routes/savedPostRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import initPg from './config/initPg.js';


connectDB();

initPg();

const app = express();

app.use(cors({
  origin: process.env.VITE_FRONTEND_URL,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use('/api/saved-posts', savedPostRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));