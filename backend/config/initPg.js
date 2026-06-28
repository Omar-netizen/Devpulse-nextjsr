import pool from './pgDb.js';

const initPg = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS saved_posts (
        id SERIAL PRIMARY KEY,
        user_id VARCHAR(255) NOT NULL,
        post_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        body TEXT NOT NULL,
        saved_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(user_id, post_id)
      )
    `);
    console.log('PostgreSQL table ready');
  } catch (err) {
    console.error('PostgreSQL init error:', err.message);
  }
};

export default initPg;