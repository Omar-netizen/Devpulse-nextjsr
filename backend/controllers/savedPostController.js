import pool from '../config/pgDb.js';

export const getSavedPosts = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM saved_posts WHERE user_id = $1 ORDER BY saved_at DESC',
      [req.user.id]
    );
    const posts = result.rows.map(row => ({
      id: row.id,
      postId: row.post_id,
      title: row.title,
      body: row.body,
      savedAt: row.saved_at
    }));
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const savePost = async (req, res) => {
  const { postId, title, body } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO saved_posts (user_id, post_id, title, body)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, post_id) DO NOTHING
       RETURNING *`,
      [req.user.id, postId, title, body]
    );
    if (result.rows.length === 0) {
      return res.status(400).json({ message: 'Post already saved' });
    }
    const row = result.rows[0];
    res.status(201).json({
      id: row.id,
      postId: row.post_id,
      title: row.title,
      body: row.body,
      savedAt: row.saved_at
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const unsavePost = async (req, res) => {
  const { postId } = req.params;
  try {
    await pool.query(
      'DELETE FROM saved_posts WHERE user_id = $1 AND post_id = $2',
      [req.user.id, postId]
    );
    res.json({ message: 'Post removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};