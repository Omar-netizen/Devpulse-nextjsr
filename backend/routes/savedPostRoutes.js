import express from 'express';
import protect from '../middleware/authMiddleware.js';
import { getSavedPosts, savePost } from '../controllers/savedPostController.js';

const router = express.Router();

router.get('/', protect, getSavedPosts);
router.post('/', protect, savePost);

export default router;