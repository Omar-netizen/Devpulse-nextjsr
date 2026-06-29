import './config/env.js';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import initPg from './config/initPg.js';
import authRoutes from './routes/authRoutes.js';
import savedPostRoutes from './routes/savedPostRoutes.js';
import contactRoutes from './routes/contactRoutes.js';

initPg();

const app = express();

app.use(cors({
  origin: process.env.VITE_FRONTEND_URL,
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRoutes);
app.use('/api/saved-posts', savedPostRoutes);
app.use('/api/contact', contactRoutes);

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;