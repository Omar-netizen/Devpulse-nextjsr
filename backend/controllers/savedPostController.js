import SavedPost from '../models/SavedPost.js';

// GET /api/saved-posts
export const getSavedPosts = async (req, res) => {
  try {
    const savedPosts = await SavedPost.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(savedPosts);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch saved posts' });
  }
};

// POST /api/saved-posts
export const savePost = async (req, res) => {
  const { postId, title, body, userId } = req.body;

  if (!postId || !title || !body) {
    return res.status(400).json({ message: 'postId, title and body are required' });
  }

  try {
    const saved = await SavedPost.create({
      user: req.user.id,
      postId,
      title,
      body,
      userId,
    });
    res.status(201).json(saved);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Post already saved' });
    }
    res.status(500).json({ message: 'Failed to save post' });
  }
};